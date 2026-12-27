// Webversion auf Handy- und Tabletgrösse, installierbar und offline. PW=… CHROME=… node test/mobile.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), fs = require('fs'), A = require('assert'), http = require('http');
const shots = process.argv[2], T = { html: 'text/html', js: 'text/javascript', png: 'image/png', webmanifest: 'application/manifest+json' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(__dirname, '../docs', path.basename(q.url.split('?')[0].replace(/\/$/, '/index.html'))); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', T[f.split('.').pop()] || 'text/plain'); r.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/klavierstunde/`;
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--autoplay-policy=no-user-gesture-required'] });
  await Promise.all([['handy-hoch', 412, 800], ['handy-quer', 800, 360], ['tablet-quer', 1180, 740], ['tablet-hoch', 800, 1180]].map(async ([n, width, height]) => {
    const c = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true }), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.stack));
    await p.addInitScript(() => { const k = { name: 'FP-30X', type: 'input', state: 'connected', open: async () => {} }; navigator.requestMIDIAccess = async () => ({ inputs: new Map([['1', k]]) }); window.send = (m, v) => k.onmidimessage({ data: [v ? 144 : 128, m, v], timeStamp: performance.now() }); });
    const shot = async s => shots && p.screenshot({ path: path.join(shots, `${n}-${s}.png`) }), fit = async w => A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n} ${w}: seitliches Scrollen`);
    const geladen = async n => { for (let i = 0; geladen.n < n && i < 200; i++) await new Promise(r => setTimeout(r, 50)); A.ok(geladen.n >= n, 'lädt einmal neu'); }; geladen.n = 0; p.on('load', () => geladen.n++); // ohne evaluate, das gilt im Browser als Antippen und verhindert das Neuladen
    await p.goto(url); await geladen(2); A.ok(await p.evaluate(() => crossOriginIsolated)); await p.tap('#piano'); await p.waitForTimeout(300); await shot('heute'); await fit('Heute'); A.equal(await p.evaluate(() => KL.audio.sound), false, 'Roland spielt selbst');
    await p.tap('#go'); await p.waitForSelector('#score svg'); await p.waitForTimeout(400); await shot('ueben'); await fit('Üben');
    const free = await p.evaluate(() => document.querySelector('.sheet').clientHeight); console.log(n, 'Platz für Noten:', free); A.ok(free >= 200, n);
    if (await p.isVisible('#more')) { await p.tap('#more'); await shot('optionen'); await fit('Optionen'); }
    await p.tap('[data-h="r"]'); await p.waitForTimeout(300); await p.evaluate(async () => { const x = KL.items.find(i => i.id === 'w-fuenf-c'); for (const k of KL.flatten(x).filter(k => k.hand === 'r')) { send(k.midi, 80); send(k.midi, 0); } });
    await p.waitForSelector('.result'); await shot('ergebnis'); await fit('Ergebnis'); for (const x of await p.$$('.result button')) A.ok(await x.isVisible());
    if (n === 'handy-hoch') { await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(500); await c.setOffline(true); srv.closeAllConnections(); await p.reload(); await p.waitForSelector('#go'); A.ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage['klavierstunde.v1']).prog).length > 0)); await p.evaluate(() => { location.hash = 'eigene'; }); await p.setInputFiles('#i-file', path.join(__dirname, 'pdf/uebung.pdf')); await p.waitForSelector('#i-pdf'); console.log('Offline geladen, Fortschritt noch da, PDF gelesen'); }
    A.deepEqual(errs, []);
  }));
  const cdp = await (await b.newContext()).newPage(); await cdp.goto(url); await cdp.evaluate(() => navigator.serviceWorker.ready); const s = await cdp.context().newCDPSession(cdp);
  const m = await s.send('Page.getAppManifest'), i = await s.send('Page.getInstallabilityErrors'); A.deepEqual(m.errors, []); console.log('Installierbarkeit, Fehler:', JSON.stringify(i.installabilityErrors));
  await b.close(); srv.close(); console.log('Mobil in Ordnung');
})().catch(e => { console.error(e); process.exit(1); });
