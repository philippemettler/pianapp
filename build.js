// Baut alles in eine einzige Datei: node build.js
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const N = { c: 0, ds: 3, fs: 6, a: 9 }, safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/\/\/# sourceMappingURL=.*$/m, '');
const samples = {};
for (const f of fs.readdirSync(path.join(__dirname, 'samples'))) { const m = /^([A-Z]s?)(\d)\.mp3$/.exec(f); if (m) samples[N[m[1].toLowerCase()] + 12 * (+m[2] + 1)] = fs.readFileSync(path.join(__dirname, 'samples', f)).toString('base64'); }
const js = R('vendor/qrcode.js') + '\n' + ['theory', 'content', 'engine', 'pdfshapes', 'glyphs', 'glyphdata', 'omr', 'pdfload', 'import', 'audio', 'midi', 'roland', 'score', 'edit', 'shots', 'photo', 'circles', 'merge', 'profiles', 'sync', 'app'].map(f => R(`src/${f}.js`)).join('\n');
// pdf.js wird nur beim PDF-Import gebraucht und liegt deshalb gepackt in der Seite
const gz = f => require('zlib').gzipSync(fs.readFileSync(path.join(__dirname, 'vendor', f)), { level: 9 }).toString('base64');
const raw = R('src/index.html').replace('/*LOGO64*/', () => Buffer.from(R('src/logo.svg').trim()).toString('base64')).replace('<!--LOGO-->', () => R('src/logo.svg').trim()).replace('/*CSS*/', () => R('src/style.css').replace('/*FONT*/', fs.readFileSync(path.join(__dirname, 'vendor/instrument-sans.woff2')).toString('base64'))).replace('/*VENDOR*/', () => safe(R('vendor/vexflow-bravura.js')))
  .replace('/*SAMPLES*/', () => 'globalThis.KL={SAMPLES:' + JSON.stringify(samples) + '}').replace('/*PDFJS*/', () => gz('pdf.min.mjs')).replace('/*PDFWORKER*/', () => gz('pdf.worker.min.mjs')).replace('/*APP*/', () => safe(js));
// Versionsangabe in den Einstellungen: Tag des Bauens und Kurzzeichen des Inhalts, in beiden Versionen gleich
const stand = `${new Date().toLocaleDateString('de-CH', { timeZone: 'Europe/Zurich' })}, Nummer ${require('crypto').createHash('sha256').update(raw).digest('hex').slice(0, 6)}`;
if (!raw.includes('@STAND@')) throw new Error('Versionsangabe fehlt'); const out = raw.replace('@STAND@', () => stand); console.log('Version', stand);
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'dist/klavierstunde.html'), out.replace('<!--PWA-->\n', ''));
console.log('dist/klavierstunde.html', (out.length / 1e6).toFixed(2), 'MB,', Object.keys(samples).length, 'Samples');

// Zweite Version für die Klavierstunde: dieselben Quellen, anderes Menü, nur hochgeladene Stücke
const swap = (s, a, b) => { if (!s.includes(a)) throw new Error('Fehlt in index.html: ' + a); return s.replace(a, () => b); };
const unterricht = [['<title>PianApp</title>', '<title>PianApp Unterricht</title>\n<script>window.UNTERRICHT=1</script>'], ['<span>PianApp</span>', '<span>PianApp<b> Unterricht</b></span>'],
  [/<nav id="nav".*<\/nav>/.exec(out)[0], '<nav id="nav" aria-label="Hauptmenü"><a class="ic i-stuecke" href="#heute">Stücke</a><a class="ic i-eigene" href="#eigene">Verwalten</a><a class="ic i-fort" href="#fortschritt">Fortschritt</a></nav>']].reduce((s, [a, b]) => swap(s, a, b), out);
fs.writeFileSync(path.join(__dirname, 'dist/unterricht.html'), unterricht.replace('<!--PWA-->\n', ''));

// Webversionen für GitHub Pages: docs/ und docs/unterricht/, je mit Installation und Offline-Betrieb
const web = (dir, out, name, short, prefix) => {
  const docs = path.join(__dirname, dir), ver = require('crypto').createHash('sha256').update(out).digest('hex').slice(0, 10);
  fs.mkdirSync(docs, { recursive: true });
  fs.writeFileSync(path.join(docs, 'index.html'), out.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-192.png">\n<script>window.PWA=1</script>'));
  fs.writeFileSync(path.join(docs, 'sw.js'), R('src/sw.js').replace('VERSION', ver).replaceAll('PREFIX', prefix));
  fs.writeFileSync(path.join(docs, 'manifest.webmanifest'), JSON.stringify({ name, short_name: short, lang: 'de', start_url: './', scope: './', display: 'fullscreen', display_override: ['fullscreen', 'standalone'], background_color: '#0d152c', theme_color: '#f5f6f8',
    icons: [192, 512].flatMap(s => ['any', 'maskable'].map(purpose => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose }))) }, null, 1));
  for (const s of [192, 512]) fs.copyFileSync(path.join(__dirname, `src/icon-${s}.png`), path.join(docs, `icon-${s}.png`));
  console.log(dir + '/', ver);
};
web('docs', out, 'PianApp', 'PianApp', 'klavierstunde');
web('docs/unterricht', unterricht, 'PianApp Unterricht', 'Unterricht', 'unterricht');
fs.writeFileSync(path.join(__dirname, 'docs/.nojekyll'), '');

// Der Dienst fürs NAS als eine einzige Datei zum Einfügen: Das Programm steht direkt in der Compose-Datei ($ muss dort doppelt stehen)
fs.writeFileSync(path.join(__dirname, 'nas/docker-compose.yml'), R('nas/vorlage.yml').replace('#DIENST#', () => R('nas/dienst.js').trim().replaceAll('$', '$$').split('\n').join('\n        ')));
