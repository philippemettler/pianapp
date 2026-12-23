// Baut alles in eine einzige Datei: node build.js
const fs = require('fs'), path = require('path'), R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const N = { c: 0, ds: 3, fs: 6, a: 9 }, safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/\/\/# sourceMappingURL=.*$/m, '');
const samples = {};
for (const f of fs.readdirSync(path.join(__dirname, 'samples'))) { const m = /^([A-Z]s?)(\d)\.mp3$/.exec(f); if (m) samples[N[m[1].toLowerCase()] + 12 * (+m[2] + 1)] = fs.readFileSync(path.join(__dirname, 'samples', f)).toString('base64'); }
const js = ['theory', 'content', 'engine', 'pdfshapes', 'glyphs', 'glyphdata', 'omr', 'pdfload', 'import', 'audio', 'midi', 'roland', 'score', 'profiles', 'app'].map(f => R(`src/${f}.js`)).join('\n');
// pdf.js wird nur beim PDF-Import gebraucht und liegt deshalb gepackt in der Seite
const gz = f => require('zlib').gzipSync(fs.readFileSync(path.join(__dirname, 'vendor', f)), { level: 9 }).toString('base64');
const out = R('src/index.html').replace('/*LOGO64*/', () => Buffer.from(R('src/logo.svg').trim()).toString('base64')).replace('<!--LOGO-->', () => R('src/logo.svg').trim()).replace('/*CSS*/', () => R('src/style.css').replace('/*FONT*/', fs.readFileSync(path.join(__dirname, 'vendor/instrument-sans.woff2')).toString('base64'))).replace('/*VENDOR*/', () => safe(R('vendor/vexflow-bravura.js')))
  .replace('/*SAMPLES*/', () => 'globalThis.KL={SAMPLES:' + JSON.stringify(samples) + '}').replace('/*PDFJS*/', () => gz('pdf.min.mjs')).replace('/*PDFWORKER*/', () => gz('pdf.worker.min.mjs')).replace('/*APP*/', () => safe(js));
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'dist/klavierstunde.html'), out.replace('<!--PWA-->\n', ''));
console.log('dist/klavierstunde.html', (out.length / 1e6).toFixed(2), 'MB,', Object.keys(samples).length, 'Samples');

// Webversion für GitHub Pages: docs/ mit Installation und Offline-Betrieb
const docs = path.join(__dirname, 'docs'), ver = require('crypto').createHash('sha256').update(out).digest('hex').slice(0, 10);
fs.mkdirSync(docs, { recursive: true });
fs.writeFileSync(path.join(docs, 'index.html'), out.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-192.png">\n<script>window.PWA=1</script>'));
fs.writeFileSync(path.join(docs, 'sw.js'), R('src/sw.js').replace('VERSION', ver));
fs.writeFileSync(path.join(docs, 'manifest.webmanifest'), JSON.stringify({ name: 'PianApp', short_name: 'PianApp', lang: 'de', start_url: './', scope: './', display: 'fullscreen', display_override: ['fullscreen', 'standalone'], background_color: '#0d152c', theme_color: '#f5f6f8',
  icons: [192, 512].flatMap(s => ['any', 'maskable'].map(purpose => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose }))) }, null, 1));
fs.writeFileSync(path.join(docs, '.nojekyll'), '');
for (const s of [192, 512]) fs.copyFileSync(path.join(__dirname, `src/icon-${s}.png`), path.join(docs, `icon-${s}.png`));
console.log('docs/', ver);
