// Prüft die automatische Temposteigerung beim Durchspielen. PW=… CHROME=… node test/tempo.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), fs = require('fs'), http = require('http'), A = require('assert');
const shots = process.argv[2];
(async () => {
  // Über http wie im Netz: Bei file:// ist der Speicher nach einem Seitenwechsel im Testbrowser manchmal leer
  const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html'); r.end(fs.readFileSync(path.join(__dirname, '../dist', q.url.startsWith('/unterricht') ? 'unterricht.html' : 'klavierstunde.html'))); }); await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--autoplay-policy=no-user-gesture-required'] });
  // Unterricht-Version: Dort ist die Steigerung aus, bis man ein Ziel wählt; Stufen gibt es keine
  const unterricht = async () => {
    const pg = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(), errs = []; pg.on('pageerror', e => errs.push(e.stack));
    await pg.addInitScript(() => { const k = { name: 'KONTROL S49', type: 'input', state: 'connected', open: async () => {} }; navigator.requestMIDIAccess = async () => ({ inputs: new Map([['1', k]]) });
      window.send = (m, v) => k.onmidimessage({ data: [v ? 144 : 128, m, v], timeStamp: performance.now() }); localStorage['unterricht.profile'] ??= '[{"id":"1","name":"Anna"}]'; localStorage['unterricht.v1'] ??= JSON.stringify({ own: [{ id: 'own-1', title: 'Probe', chords: 'C | G', ts: 4, tempo: 180, pattern: 'block' }] }); });
    await pg.goto(`http://localhost:${srv.address().port}/unterricht`);
    await pg.evaluate(() => { const c = KL.audio, o = c.click, p = KL.custom({ id: 'own-1', title: 'Probe', chords: 'C | G', ts: 4, tempo: 180, pattern: 'block' }); let last = 0; window.starts = [];
      c.click = (t, s) => { o(t, s); if (t - last > 2.2 || !last) { const v = +document.querySelector('#spd').value, sp = 60 / (180 * v); starts.push(v); for (const n of KL.flatten(p)) { const when = t + (4 + n.t) * sp, iv = setInterval(() => { if (c.heard() >= when) { clearInterval(iv); send(n.midi, 90); setTimeout(() => send(n.midi, 0), 60); } }, 2); } } last = t; }; });
    await pg.locator('[data-open]').first().click(); await pg.waitForSelector('#score svg'); await pg.click('[data-mode="play"]'); await pg.waitForTimeout(200); A.deepEqual([await pg.inputValue('#goal'), await pg.inputValue('#spd')], ['0', '1']);
    await pg.selectOption('#goal', '0.8'); await pg.waitForTimeout(200); A.equal(await pg.inputValue('#spd'), '0.6'); await pg.click('#run');
    await pg.waitForFunction(() => /Zieltempo erreicht/.test(document.querySelector('.result h2')?.textContent), null, { timeout: 60000 }); A.deepEqual(await pg.evaluate(() => starts), [.6, .7, .8]);
    A.doesNotMatch(await pg.textContent('.result'), /Weiter/); A.ok(!await pg.evaluate(() => JSON.parse(localStorage['unterricht.v1']).prog['own-1'].stage), 'keine Stufen'); A.deepEqual(errs, []);
  };
  await Promise.all([unterricht(), ...[['laptop', 1366, 768], ['handy', 412, 800], ['handy-quer', 800, 360]].map(async ([name, width, height]) => {
    const pg = await (await b.newContext({ viewport: { width, height }, hasTouch: name !== 'laptop' })).newPage(), errs = []; pg.on('pageerror', e => errs.push(e.stack));
    const shot = async n => shots && pg.screenshot({ path: path.join(shots, `${name}-${n}.png`) }), prog = () => pg.evaluate(() => JSON.parse(localStorage['klavierstunde.v1']).prog['ode-bass']?.stage);
    await pg.addInitScript(() => {
      const k = { name: 'KONTROL S49', type: 'input', state: 'connected', open: async () => {} }; navigator.requestMIDIAccess = async () => ({ inputs: new Map([['1', k]]) });
      window.send = (m, v) => k.onmidimessage({ data: [v ? 144 : 128, m, v], timeStamp: performance.now() });
      if (location.protocol === 'http:') localStorage['klavierstunde.v1'] ??= JSON.stringify({ prog: { 'ode-bass': { stage: 3, runs: [], last: 1 } } });
    });
    const open = async () => {
      await pg.goto('about:blank'); await pg.goto(`http://localhost:${srv.address().port}/#stuecke`);
      // Kurzes, schnelles Stück; die App spielt sich bei jedem Vorzähler selbst, solange autoplay gesetzt ist
      await pg.evaluate(() => { const p = KL.items.find(i => i.id === 'ode-bass'), c = KL.audio; p.bars = p.bars.slice(0, 2); p.tempo = 200; window.autoplay = true; window.starts = []; let last = 0;
        const o = c.click; c.click = (t, s) => { o(t, s); if (t - last > 2.2 || !last) { const sp = 60 / (200 * +document.querySelector('#spd').value); starts.push(+document.querySelector('#spd').value);
          if (autoplay) for (const n of KL.flatten(p)) { const when = t + (4 + n.t) * sp, iv = setInterval(() => { if (c.heard() >= when) { clearInterval(iv); send(n.midi, 90); setTimeout(() => send(n.midi, 0), 60); } }, 2); } } last = t; }; });
      await pg.click('[data-open="ode-bass"]'); await pg.waitForSelector('#score svg'); await pg.waitForTimeout(300);
    };
    const result = async (re, ms = 15000) => { await pg.waitForFunction(r => new RegExp(r).test(document.querySelector('.result h2')?.textContent), re, { timeout: ms }); };
    const row = () => pg.$$eval('.result button', x => x.map(b => b.textContent));

    // Ein Start genügt: 60, 70, 80, 90, 100 %
    await open(); A.equal(await pg.inputValue('#spd'), '0.6'); A.equal(await pg.inputValue('#goal'), '1'); await shot('1-bereit'); await pg.click('#run');
    await result('weiter mit 70 %'); await pg.waitForTimeout(150); await shot('2-schneller'); A.match((await row())[0], /^Weiter mit 70 % \(\d\)$/); A.equal(await prog(), 4);
    A.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'seitliches Scrollen');
    await result('weiter mit 90 %', 40000); A.equal(await prog(), 5); await result('Stück geschafft', 40000); await shot('3-ziel'); A.equal(await prog(), 6);
    A.deepEqual(await pg.evaluate(() => starts), [.6, .7, .8, .9, 1]); A.ok(!(await row()).some(t => /Weiter mit|Anhalten/.test(t)));
    if (name !== 'laptop') { A.deepEqual(errs, []); return; }

    // Geschafftes Stück beginnt bei 80 %. Anhalten bricht den Neustart ab, Weiter löst ihn sofort aus
    await open(); A.equal(await pg.inputValue('#spd'), '0.8'); await pg.click('#run'); await result('weiter mit 90 %'); await pg.click('text=Anhalten'); await pg.waitForTimeout(7000);
    A.deepEqual(await pg.evaluate(() => starts), [.8]); A.equal((await row())[0], 'Weiter mit 90 %');
    // Mit vielen Fehlern bleibt das Tempo, nichts startet von selbst
    await pg.evaluate(() => { autoplay = false; }); await pg.click('.result .main'); await result('Das braucht'); await pg.waitForTimeout(7000);
    A.deepEqual(await pg.evaluate(() => starts), [.8, .9]); A.equal(await pg.inputValue('#spd'), '0.9'); await shot('4-fehler');
    // Zieltempo gilt je Stück und bleibt; „Aus“ schaltet die Steigerung überall ab
    await pg.selectOption('#goal', '0.8'); await pg.waitForTimeout(200); A.equal(await pg.inputValue('#spd'), '0.6'); await open(); A.deepEqual([await pg.inputValue('#goal'), await pg.inputValue('#spd')], ['0.8', '0.6']);
    await pg.selectOption('#goal', '0'); await pg.waitForTimeout(200); await pg.click('#run'); await result('Das sitzt'); A.ok(!(await row()).includes('Anhalten')); await open(); A.deepEqual([await pg.inputValue('#goal'), await pg.inputValue('#spd')], ['0', '1']);
    A.deepEqual(errs, []);
  })]);
  console.log('Temposteigerung in Ordnung'); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
