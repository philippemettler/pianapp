// Prüft den Import in der App. PW=<Pfad zu playwright-core> CHROME=<Browser> node test/import.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), fs = require('fs'), A = require('assert'), http = require('http'), F = require('./fixtures.js');
const shots = process.argv[2], html = fs.readFileSync(path.join(__dirname, '../docs/index.html'));
(async () => {
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(html); }); await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--autoplay-policy=no-user-gesture-required'] }), errs = [];
  const file = (name, d) => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from(d) });
  await Promise.all([['laptop', 1366, 768, false], ['handy', 412, 800, true], ['handy-quer', 800, 360, true]].map(async ([n, width, height, hasTouch]) => {
    const c = await b.newContext({ viewport: { width, height }, serviceWorkers: 'block', hasTouch }), p = await c.newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.stack)); p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && errs.push(m.text()));
    await p.addInitScript(() => { const k = { name: 'KONTROL S49 MK3 Main', type: 'input', state: 'connected', open: async () => {} }; navigator.requestMIDIAccess = async () => ({ inputs: new Map([['1', k]]) }); window.send = (m, v) => k.onmidimessage({ data: [v ? 144 : 128, m, v], timeStamp: performance.now() }); });
    const shot = async s => shots && p.screenshot({ path: path.join(shots, `${n}-${s}.png`) }), fit = async w => A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n} ${w}: seitliches Scrollen`);
    const own = () => p.evaluate(() => JSON.parse(localStorage['klavierstunde.v1']).own), pick = f => p.setInputFiles('#i-file', f);
    const play = hands => p.evaluate(async h => { const o = JSON.parse(localStorage['klavierstunde.v1']).own.at(-1), by = new Map(); for (const x of KL.flatten(KL.imported(o)).filter(x => h.includes(x.hand))) by.set(x.t, [...(by.get(x.t) || []), x.midi]); for (const [, ns] of [...by].sort((a, b) => a[0] - b[0])) { ns.forEach(m => send(m, 80)); ns.forEach(m => send(m, 0)); } }, hands);
    await p.goto(url); await p.click('#piano'); await p.click('#nav a[href="#eigene"]'); await shot('1-eigene'); await fit('Eigene Songs');
    await pick(file('noten.pdf', '%PDF-1.7')); await p.waitForFunction(() => /beschädigt/.test(document.querySelector('#i-err').textContent));
    // MusicXML: beide Hände bis Stufe 3
    await pick(file('lied.mxl', F.zip([['lied.musicxml', F.demo]]))); await p.waitForSelector('#i-score svg'); A.equal(await p.inputValue('#i-t'), 'Testlied'); A.equal(await p.isVisible('#i-foldrow'), false); await p.waitForTimeout(100); await shot('2-einrichten'); await fit('Einrichten');
    await p.click('#i-go'); await p.waitForSelector('#score svg'); await p.waitForTimeout(300); await shot('3-ueben'); await fit('Üben');
    for (const h of ['r', 'l', 'rl']) { await play(h); await p.waitForSelector('.result'); A.match(await p.textContent('.result b'), /100/); await p.click('.result .main'); await p.waitForTimeout(300); }
    const id = (await own())[0].id; A.equal(await p.evaluate(id => JSON.parse(localStorage['klavierstunde.v1']).prog[id].stage, id), 3);
    // Laufende Triolen und zweite Stimmen auch beim Vorspielen
    await p.click('#demo'); await p.waitForTimeout(900); await shot('4-vorspielen'); await p.click('#demo');
    // MIDI mit Begleitspur, Auftakt-Leertakt und Tönen ausserhalb von 49 Tasten
    await p.evaluate(() => { location.hash = 'heute'; }); await p.click('#nav a[href="#eigene"]');
    const mel = Array.from({ length: 48 }, (_, i) => [[76, 79, 84, 88][i % 4], 4 + i, .9]);
    await pick(file('Mein_Hit.mid', F.midi([{ name: 'Piano RH', notes: mel }, { name: 'Piano LH', ch: 1, notes: mel.filter((_, i) => i % 4 === 0).map(([, t]) => [31, t, 3.9]) }, { name: '<b>Bass', ch: 2, notes: mel.map(([, t]) => [40, t, .9]) }])));
    await p.waitForSelector('#i-foldrow', { state: 'visible' }); A.equal(await p.inputValue('#i-from'), '1', 'leerer Takt am Anfang entfällt'); A.match(await p.textContent('#i-foldt'), /24 Töne/); A.ok(await p.isChecked('#i-fold')); A.match(await p.textContent('.list'), /<b>Bass/);
    await p.selectOption('[data-role="0"]', ''); await p.selectOption('[data-role="1"]', ''); A.ok(await p.isDisabled('#i-go')); await p.selectOption('[data-role="0"]', 'r'); await p.selectOption('[data-role="1"]', 'l'); await p.waitForTimeout(150); await shot('5-midi'); await fit('MIDI');
    await p.click('#i-go'); await p.waitForSelector('#score svg'); await p.waitForTimeout(200); A.equal(await p.locator('.k').count(), 49);
    if (await p.isVisible('#more')) await p.click('#more'); await p.click('[data-mode="play"]'); await p.waitForTimeout(200); A.match(await p.textContent('#opts'), /Übrige Stimmen/);
    await p.selectOption('#to', { value: '1' }); await p.waitForTimeout(200); await p.selectOption('#spd', '1.1'); await p.waitForTimeout(200); await p.evaluate(() => { const o = KL.audio.note; window.heard = []; KL.audio.note = (m, ...a) => { heard.push(m); o(m, ...a); }; }); await p.click('#run'); await p.waitForSelector('.result', { timeout: 20000 }); A.deepEqual(await p.evaluate(() => heard), Array(8).fill(40)); await shot('6-ergebnis');
    // Nach dem Neuladen noch da; ohne Verschieben wird die Klaviatur breiter
    await p.reload(); await p.click('#nav a[href="#eigene"]'); A.equal((await own()).length, 2); await shot('7-liste'); await fit('Liste');
    await p.locator('[data-edit]').nth(1).click(); await p.uncheck('#i-fold'); await p.click('#i-go'); await p.waitForSelector('#score svg'); A.ok(await p.locator('.k').count() > 49); await p.click('[data-h="rl"]', { force: true }).catch(() => {}); await p.waitForTimeout(200); await shot('8-breit');
    await p.evaluate(() => { location.hash = 'heute'; }); A.equal(await p.locator('.k').count(), 49);
    // Voller Speicher: klare Meldung, nichts geht verloren
    await p.click('#nav a[href="#eigene"]'); await p.locator('[data-edit]').nth(1).click(); await p.evaluate(() => { window.set0 = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('voll'); }; }); await p.click('#i-go'); A.match(await p.textContent('#i-err'), /Speicher/); await p.evaluate(() => { Storage.prototype.setItem = set0; });
    await p.click('#i-no'); await p.locator('[data-del]').nth(1).click(); await p.locator('[data-del]').nth(1).click(); A.equal((await own()).length, 1);
    // PDF aus einem Notenprogramm: Vorschau, als MIDI speichern, üben
    await pick(path.join(__dirname, 'pdf/uebung.pdf')); await p.waitForSelector('#i-score svg'); A.equal(await p.inputValue('#i-t'), 'Testblatt'); A.match(await p.textContent('#i-pdf'), /Vergleiche/); await p.waitForTimeout(100); await shot('9-pdf'); await fit('PDF');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#i-mid')]); A.equal(dl.suggestedFilename(), 'Testblatt.mid'); A.equal(fs.readFileSync(await dl.path()).toString('latin1', 0, 4), 'MThd');
    await p.click('#i-go'); await p.waitForSelector('#score svg'); await p.waitForTimeout(300); await shot('10-pdf-ueben'); await play('r'); await p.waitForSelector('.result'); A.match(await p.textContent('.result b'), /100/); A.equal((await own()).length, 2); await p.evaluate(() => { location.hash = 'heute'; });
    await p.click('#nav a[href="#stuecke"]'); await p.waitForFunction(() => /Testlied/.test(document.querySelector('main')?.textContent)); await c.close(); console.log(n, 'in Ordnung');
  }));
  A.deepEqual(errs, []); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
