// Prüft die Profile. PW=<Pfad zu playwright-core> CHROME=<Browser> node test/profiles.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), fs = require('fs'), A = require('assert'), http = require('http');
const shots = process.argv[2], html = fs.readFileSync(path.join(__dirname, '../docs/index.html'));
(async () => {
  // Über http, weil sich Testdaten bei file:// nicht vor dem Laden setzen lassen
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(html); }); await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch({ executablePath: process.env.CHROME }), errs = [];
  await Promise.all([['laptop', 1366, 768], ['handy', 412, 800], ['handy-quer', 800, 360]].map(async ([n, width, height]) => {
    const c = await b.newContext({ viewport: { width, height }, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => errs.push(e.stack));
    const shot = async s => shots && p.screenshot({ path: path.join(shots, `${n}-${s}.png`) });
    const store = k => p.evaluate(k => JSON.parse(localStorage.getItem(k)), k), loaded = f => Promise.all([p.waitForEvent('load'), f()]);
    const fit = async w => A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${n} ${w}: seitliches Scrollen`);
    // Fortschritt aus der Version ohne Profile
    await p.addInitScript(() => { if (!localStorage.getItem('klavierstunde.v1') && !localStorage.getItem('klavierstunde.profile')) localStorage.setItem('klavierstunde.v1', JSON.stringify({ prog: { 'ode-bass': { stage: 4, runs: [], last: 1 } }, set: { volume: .8, soundBy: {}, input: 'auto', octave: 1, fingers: false, lag: 0, metro: true, help: 'auto', melody: true } })); });
    await p.goto(url);
    A.equal(await p.textContent('#who'), 'Profile'); A.ok(await p.isVisible('#go'), 'ein Profil: keine Auswahl'); await fit('Heute');
    // Zweites Profil
    await p.click('#who'); await p.fill('[data-name="1"]', 'Anna'); await p.fill('#p-name', 'anna'); await p.click('#p-new button'); A.match(await p.textContent('#p-msg'), /gibt es schon/);
    await p.fill('#p-name', '<b>Ben'); await p.click('#p-new button'); await shot('profile'); await fit('Profile'); A.equal(await p.textContent('#who'), 'Anna');
    const id = (await store('klavierstunde.profile'))[1].id, K2 = 'klavierstunde.v1.' + id;
    await loaded(() => p.click('[data-use]')); A.equal(await p.textContent('#who'), '<b>Ben'); await p.click('#nav a[href="#fortschritt"]'); A.match(await p.textContent('main'), /Noch nichts/);
    await p.evaluate(() => { location.hash = 'heute'; }); await p.selectOption('#mins', '15'); await shot('heute'); await fit('Heute mit Namen');
    A.equal((await store(K2)).minutes, 15); A.equal((await store(K2)).set.octave, 1); A.equal((await store(K2)).set.fingers, true);
    A.equal((await store('klavierstunde.v1')).prog['ode-bass'].stage, 4); A.equal((await store('klavierstunde.v1')).minutes, 30);
    // Neu geöffnet: Auswahl, danach der alte Fortschritt
    const q = await c.newPage(); q.on('pageerror', e => errs.push(e.stack)); await q.goto(url); await p.close(); A.equal(await q.isVisible('#go'), false); A.equal(await q.isVisible('#kb'), false);
    if (shots) await q.screenshot({ path: path.join(shots, n + '-auswahl.png') });
    await Promise.all([q.waitForEvent('load'), q.click('[data-who="1"]')]); await q.click('#nav a[href="#fortschritt"]'); A.match(await q.textContent('main'), /Ode an die Freude/);
    await q.reload(); A.equal(await q.textContent('#who'), 'Anna', 'Neuladen behält die Wahl');
    // Lange Pause im Hintergrund: neu fragen
    await Promise.all([q.waitForEvent('load'), q.evaluate(() => { let h = true; Object.defineProperty(document, 'hidden', { get: () => h }); document.dispatchEvent(new Event('visibilitychange')); h = false; const t = Date.now() + 31 * 60e3; Date.now = () => t; document.dispatchEvent(new Event('visibilitychange')); })]);
    await q.waitForSelector('[data-who]'); await Promise.all([q.waitForEvent('load'), q.click('[data-who="1"]')]);
    // Das aktive Profil löschen: weg, auch nach dem Neuladen, und das andere bleibt
    await q.click('#who'); await q.click('[data-rm="1"]'); A.ok(await q.evaluate(() => localStorage['klavierstunde.v1']), 'erst nach Rückfrage'); await Promise.all([q.waitForEvent('load'), q.click('[data-rm="1"]')]);
    A.equal(await q.textContent('#who'), '<b>Ben'); await q.reload(); A.equal(await q.evaluate(() => localStorage.getItem('klavierstunde.v1')), null); A.equal(await q.evaluate(k => JSON.parse(localStorage[k]).minutes, K2), 15);
    await c.close(); console.log(n, 'in Ordnung');
  }));
  A.deepEqual(errs, []); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
