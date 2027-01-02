// Takt für Takt durch ein fotografiertes Blatt, mit nachgestelltem Notenerkenner. PW=<playwright> CHROME=<Browser> node test/gefuehrt.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), http = require('http'), fs = require('fs'), path = require('path'), A = require('assert');
const ROOT = path.join(__dirname, '../docs'), T = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', wasm: 'application/wasm', json: 'application/json' };
// Gelesen: zwei Zeilen mit 3 und 2 Takten; auf dem Blatt hat die zweite Zeile 3 Takte
const bars = ['EDCC', 'DDEr', 'GGGG', 'CDEF', 'ErCr'], note = (s, v, oct) => `<note>${s === 'r' ? '<rest/>' : `<pitch><step>${s}</step><octave>${oct}</octave></pitch>`}<duration>${v === 2 ? 4 : 1}</duration><voice>${v}</voice><type>${v === 2 ? 'whole' : 'quarter'}</type><staff>${v}</staff></note>`;
const xml = `<score-partwise><part-list><score-part id="P1"><part-name>K</part-name></score-part></part-list><part id="P1">${bars.map((l, i) => `<measure number="${i + 1}">${i === 3 ? '<print new-system="yes" />' : ''}${i ? '' : '<attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>'}${note('C', 2, 3)}<backup><duration>4</duration></backup>${[...l].map(s => note(s, 1, 4)).join('')}</measure>`).join('')}</part></score-partwise>`;
const blatt = () => { // Blatt mit zwei Klavierzeilen zu drei Takten
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1100; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1600, 1100); g.fillStyle = '#111';
  for (const y of [150, 600]) { for (const s of [0, 170]) for (let i = 0; i < 5; i++) g.fillRect(100, y + s + i * 16, 1400, 2); for (let i = 0; i < 4; i++) g.fillRect(100 + i * 1398 / 3, y, 3, 236); for (let k = 0; k < 12; k++) { const x = 190 + k * 110; g.beginPath(); g.ellipse(x, y + 40 + (k % 4) * 8, 10, 7, -.3, 0, 7); g.fill(); g.fillRect(x + 8, y - 12 + (k % 4) * 8, 2, 52); } }
  return c.toDataURL('image/png').split(',')[1];
};
(async () => {
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROME }), errs = [];
  await Promise.all([['', 390, 780], ['unterricht/', 412, 800], ['', 800, 360], ['unterricht/', 1366, 768]].map(async ([f, width, height]) => {
    const p = await (await b.newContext({ viewport: { width, height }, hasTouch: width < 900 })).newPage(), tag = (f || 'haupt/') + width; p.setDefaultTimeout(15000); p.on('pageerror', e => errs.push(tag + e.stack));
    await p.goto(`http://localhost:${srv.address().port}/${f}`); if (f) { await p.fill('#g-a', 'Anna'); await Promise.all([p.waitForEvent('load'), p.click('#g-new button')]); } await p.waitForFunction(() => crossOriginIsolated && navigator.serviceWorker.controller, null, { timeout: 40000 }); await p.waitForTimeout(800);
    const shot = n => process.argv[2] && p.screenshot({ path: path.join(process.argv[2], `gefuehrt-${tag.replace('/', '-')}-${n}.png`) }), fits = async () => A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), tag + ': zu breit');
    const B = async t => { await p.click(`#i-fix button:text-is("${t}")`); await p.waitForTimeout(150); }, takt = () => p.textContent('#g-t'), info = () => p.textContent('#g-info'), ton = () => p.textContent('#i-tone');
    const start = async ok => { await p.evaluate(([x, ok]) => { KL.photo.read = async (pages, say, signal, plain) => { if (!ok) throw new Error('x'); return KL.imports.readPhotos([x], plain); }; }, [xml, ok]); await p.click('#nav a[href="#eigene"]'); await p.setInputFiles('#i-file', { name: 'b.png', mimeType: 'image/png', buffer: Buffer.from(await p.evaluate(blatt), 'base64') }); await p.waitForSelector('#u-guide:enabled'); await p.fill('#u-title', 'Lied'); await p.click('#u-guide'); await p.waitForFunction(() => /Takte? in/.test(document.querySelector('#u-wait')?.textContent)); };
    const wait = () => p.textContent('#u-wait');
    await start(true); A.equal(await wait(), '6 Takte in 2 Zeilen.', tag); await fits();
    // Von Hand: Strich ziehen, löschen, einfügen; Zeile löschen und wieder einfügen
    const s = p.locator('.strich').nth(1); await s.scrollIntoViewIfNeeded(); let q = await s.boundingBox(); const x = q.x + q.width / 2, y = q.y + 12;
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 30, y, { steps: 3 }); await p.mouse.up(); q = await p.locator('.strich').nth(1).boundingBox(); A.ok(Math.abs(q.x + q.width / 2 - x - 30) < 3, tag + ': Strich nicht gezogen');
    await p.click('#p-act button:text-is("Taktstrich löschen")'); A.equal(await wait(), '5 Takte in 2 Zeilen.'); await p.click('#p-act button:text-is("Taktstrich einfügen")'); const fig = p.locator('.plan figure'), at = async (x, y) => { const q = await fig.boundingBox(); await fig.click({ position: { x: q.width * x / 1600, y: q.height * y / 1100 } }); }; await at(566, 268); A.equal(await wait(), '6 Takte in 2 Zeilen.'); await shot(1);
    const g = p.locator('.griff').nth(3); await g.scrollIntoViewIfNeeded(); await g.click(); await p.click('#p-act button:text-is("Zeile löschen")'); A.equal(await wait(), '3 Takte in 1 Zeile.'); await p.click('#p-act button:text-is("Zeile einfügen")'); await at(800, 718); A.equal(await wait(), '4 Takte in 2 Zeilen.');
    for (const k of [1, 2]) { await p.click('#p-act button:text-is("Taktstrich einfügen")'); await at(100 + k * 466, 718); } A.equal(await wait(), '6 Takte in 2 Zeilen.');
    // Angaben, dann Ton für Ton
    await p.click('#p-go'); await p.waitForSelector('#f-go'); await shot(2); await fits(); A.deepEqual(await p.evaluate(() => ['t', 'sig', 'key', 'up', 'r', 'l'].map(i => document.getElementById('f-' + i).value)), ['Lied', '4/4', '0', '', 'g', 'f']);
    await p.selectOption('#f-key', '1'); await p.click('#f-go'); await p.waitForSelector('#i-score svg'); await p.waitForSelector('#g-bild canvas'); await shot(3); await fits();
    A.equal(await takt(), 'Takt 1 von 6');
    // Viertelstriche: vier Linien, die erste und zweite genau bei den ersten zwei Tönen; neue Töne landen auf der angetippten Linie
    const striche = () => p.evaluate(() => [...document.querySelectorAll('#i-score .viertel')].map(l => +l.getAttribute('x1')).sort((a, b) => a - b)); A.equal((await striche()).length, 4); A.ok(Math.abs((await striche())[0] - await p.evaluate(() => +document.querySelector('.ring').getAttribute('cx'))) < 1, tag + ': Strich neben dem Ton');
    A.match(await info(), /^Ton 1 von 5\./); A.match(await ton(), /^E, Oktave 4/);
    await B('Ton stimmt'); A.match(await ton(), /^C, Oktave 3/); await B('Ton stimmt'); A.match(await ton(), /^D/); await B('Höher'); A.match(await ton(), /^E/); await B('Ton stimmt'); await B('Ton stimmt'); A.match(await info(), /^Ton 5/); await B('Ton stimmt');
    A.equal(await takt(), 'Takt 2 von 6'); await B('Zurück'); A.equal(await takt(), 'Takt 1 von 6, bestätigt'); await B('Ganzer Takt stimmt'); A.match(await info(), /Rechte Hand: 3 von 4 Vierteln/); await B('Ganzer Takt stimmt');
    // Später weitermachen
    await p.click('#g-pause'); await p.waitForSelector('[data-edit]'); await p.click('[data-edit]'); await p.waitForSelector('#i-score svg'); const grip = await p.locator('#g-t').count(); if (!grip) await p.click('#g-start'); await p.waitForSelector('#g-bild canvas'); A.equal(await takt(), 'Takt 3 von 6');
    await B('Ganzer Takt stimmt'); A.match(await info(), /ging dieser Takt nicht auf|schau genau hin/); await B('Ganzer Takt stimmt'); await B('Ganzer Takt stimmt');
    // Sechster Takt wurde nicht gelesen: Ton von Hand einfügen
    A.match(await info(), /keinen Ton gelesen/); await B('Ton einfügen'); const sc = await p.locator('#i-score svg').boundingBox(), c = { x: sc.x + (await striche())[2], y: sc.y + sc.height * .35 }; await p.mouse.click(c.x, c.y); await p.waitForTimeout(200); A.match(await info(), /^Ton 1 von 1/, tag); await shot(4); await B('Ganzer Takt stimmt');
    A.match(await p.textContent('#g-fertig'), /Alle 6 Takte/); await shot(5); await p.click('#i-go'); await p.waitForFunction(() => !document.querySelector('#i-go'));
    const o = await p.evaluate(() => { const k = Object.keys(localStorage).find(k => { try { return JSON.parse(localStorage[k]).own?.length; } catch { return false; } }); return JSON.parse(localStorage[k]).own.at(-1); });
    A.deepEqual(o.tracks.map((t, i) => o.roles[i]), ['r', 'l']); A.equal(o.key, 1); A.deepEqual(o.tracks[0].n.slice(0, 4).map(n => n[0]), [64, 64, 60, 60]); A.ok(o.tracks[0].n.some(n => n[0] === 66), tag + ': F wird in G-Dur zu Fis'); A.ok(o.tracks.some(t => t.n.some(n => n[1] === 5 * 1920 + 960)));
    // Notenerkenner fällt aus: leere Takte, von Hand weiter
    await p.goto(p.url().split('#')[0]); await p.waitForSelector('#nav a[href="#eigene"]'); if (f && await p.locator('#nav').isHidden()) await p.click('main button:has-text("Anna")'); await start(false); await p.click('#p-go'); await p.waitForSelector('#f-hint'); await p.click('#f-go'); await p.waitForSelector('#i-score svg'); A.match(await info(), /keinen Ton gelesen/); await shot(6); await fits();
    console.log(tag, 'in Ordnung');
  }));
  A.deepEqual(errs, []); await b.close(); srv.close(); srv.closeAllConnections(); console.log('Geführtes Auslesen in Ordnung');
})().catch(e => { console.error(e); process.exit(1); });
