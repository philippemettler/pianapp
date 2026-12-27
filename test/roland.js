// Prüft das Metronom im Klavier mit einem simulierten FP-30X. PW=… CHROME=… node test/roland.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), A = require('assert');
const shots = process.argv[2], near = (a, b, tol, t) => A.ok(Math.abs(a - b) <= tol, `${t}: ${a} statt ${b}`);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--autoplay-policy=no-user-gesture-required'] });
  const open = async (deny, fault = '') => {
    const pg = await b.newPage({ viewport: { width: 1366, height: 768 } }), errs = []; pg.on('pageerror', e => errs.push(e.stack)); pg.errs = errs;
    await pg.addInitScript(([deny, fault]) => {
      window.log = []; window.asked = []; const piano = { bpm: 108, beat: 3, on: false, hello: false }; window.piano = piano;
      window.IN = { name: 'FP-30X', type: 'input', state: 'connected', open: async () => {}, onmidimessage: null };
      window.OUT = { name: 'FP-30X', type: 'output', state: 'connected', send(d, at) { const now = performance.now(); at = Math.max(now, at || 0); if (!asked.at(-1)) throw new Error('kein SysEx'); setTimeout(() => {
        const a = d.slice(8, 12).join(' '), v = d.slice(12, -2); if (a === '1 0 3 6') piano.hello = true; if (!piano.hello) return; log.push({ a, v, at });
        if (a === '1 0 3 9') piano.bpm = v[0] * 128 + v[1]; if (a === '1 0 2 31') piano.beat = v[0]; if (a === '1 0 3 26' && fault !== 'stumm') piano.on = !!v[0];
        if (d[7] === 0x11 && fault !== 'antwortlos') { const x = d[11] === 8 ? [1, 0, 1, 8, piano.bpm >> 7, piano.bpm & 127] : [1, 0, 1, 15, +piano.on]; IN.onmidimessage?.({ data: new Uint8Array([0xf0, 0x41, 0x10, 0, 0, 0, 0x28, 0x12, ...x, (128 - x.reduce((s, y) => s + y, 0) % 128) % 128, 0xf7]) }); } }, at - now); } };
      navigator.requestMIDIAccess = async o => { asked.push(!!o?.sysex); if (o?.sysex && deny) throw new DOMException('nein', 'NotAllowedError'); return { inputs: new Map([['1', IN]]), outputs: new Map([['1', OUT]]), onstatechange: null }; };
    }, [deny, fault]);
    await pg.goto('file://' + path.resolve(__dirname, '../dist/klavierstunde.html#stuecke')); await pg.waitForTimeout(300); await pg.click('#piano'); await pg.waitForTimeout(200); return pg;
  };
  const enable = async pg => { await pg.click('#gear'); await pg.check('#s-rol'); await pg.waitForTimeout(700); };
  const pg = await open(false), shot = async n => shots && pg.screenshot({ path: path.join(shots, n + '.png') }), sw = () => pg.evaluate(() => log.filter(x => x.a === '1 0 3 26'));
  A.deepEqual(await pg.evaluate(() => [asked, log.length]), [[false], 0], 'ohne Einschalten keine Steuerung'); await enable(pg);
  A.equal(await pg.evaluate(() => asked.at(-1)), true); await pg.click('#s-ok');

  // Tempo folgt der Übung und jeder Änderung, auch im Warte-Modus
  await pg.click('[data-open="ode-bass"]'); await pg.waitForSelector('#score svg'); await pg.waitForTimeout(400);
  const tempo = await pg.evaluate(() => KL.items.find(i => i.id === 'ode-bass').tempo); A.equal(await pg.evaluate(() => piano.bpm), tempo); A.equal(await pg.evaluate(() => piano.on), false);
  await pg.click('#gear'); A.match(await pg.textContent('#s-rolm'), new RegExp(`Tempo ${tempo}`)); await shot('roland-einstellungen'); await pg.click('#s-ok');
  await pg.click('[data-mode="play"]'); await pg.selectOption('#to', { value: '1' }); await pg.selectOption('#spd', '1.1'); await pg.waitForTimeout(400);
  const bpm = Math.round(tempo * 1.1); A.deepEqual(await pg.evaluate(() => [piano.bpm, piano.beat]), [bpm, 3]); A.match(await pg.textContent('#opts'), /Metronom \(Klavier\)/); await shot('roland-ueben');

  // Durchspielen: Das Klavier startet auf der Eins des Vorzählers, die App klickt nicht, am Ende ist Ruhe
  await pg.evaluate(() => { log.length = 0; window.clicks = []; KL.audio.click = (t, s) => clicks.push([t, s]); }); await pg.click('#run');
  await pg.waitForFunction(() => piano.on); const at = (await sw()).at(-1).at; const sp = 60000 / bpm;
  // richtig zum Klavier-Klick gespielte Töne müssen als „im Takt“ gelten
  await pg.evaluate(([at, sp]) => { for (const n of KL.flatten(KL.items.find(i => i.id === 'ode-bass')).filter(n => n.bar < 2)) setTimeout(() => { const t = at + (4 + n.t) * sp; IN.onmidimessage({ data: [0x90, n.midi, 80], timeStamp: t }); IN.onmidimessage({ data: [0x80, n.midi, 0], timeStamp: t + 50 }); }, at + (4 + n.t) * sp - performance.now()); }, [at, sp]);
  await pg.waitForSelector('.result', { timeout: 20000 }); const s = await sw(); A.deepEqual(s.map(x => x.v[0]), [0, 1, 0]);
  near(s[2].at - s[1].at, 12 * sp - 40, 40, 'Dauer Vorzähler plus zwei Takte'); A.equal(await pg.evaluate(() => clicks.length), 0); const t = await pg.textContent('.result p'); console.log(t); A.match(t, /100 % der Treffer im Takt/);

  // Temposteigerung: Nach einem gelungenen Durchspielen startet das Klavier-Metronom von selbst im höheren Tempo
  await pg.selectOption('#spd', '0.9'); await pg.waitForTimeout(400); A.equal(await pg.evaluate(() => piano.bpm), Math.round(tempo * .9)); await pg.evaluate(() => { log.length = 0; }); await pg.click('#run'); await pg.waitForFunction(() => piano.on);
  await pg.evaluate(([at, sp]) => { for (const n of KL.flatten(KL.items.find(i => i.id === 'ode-bass')).filter(n => n.bar < 2 && n.hand === 'r')) setTimeout(() => { const t = at + (4 + n.t) * sp; IN.onmidimessage({ data: [0x90, n.midi, 80], timeStamp: t }); IN.onmidimessage({ data: [0x80, n.midi, 0], timeStamp: t + 50 }); }, at + (4 + n.t) * sp - performance.now()); }, [(await sw()).at(-1).at, 60000 / Math.round(tempo * .9)]);
  await pg.waitForSelector('text=Anhalten', { timeout: 20000 }); await pg.waitForFunction(t => piano.on && piano.bpm === t, tempo, { timeout: 10000 }); await pg.click('#run'); await pg.waitForTimeout(250); A.equal(await pg.evaluate(() => piano.on), false); await pg.selectOption('#spd', '1.1'); await pg.waitForTimeout(300);

  // Abbruch schaltet das Metronom sofort aus; ohne Häkchen zählt es nur vor
  await pg.evaluate(() => { log.length = 0; }); await pg.click('#run'); await pg.waitForFunction(() => piano.on); await pg.click('#run'); await pg.waitForTimeout(250); A.equal(await pg.evaluate(() => piano.on), false);
  await pg.uncheck('#metro'); await pg.evaluate(() => { log.length = 0; }); await pg.click('#run'); await pg.waitForFunction(() => log.filter(x => x.a === '1 0 3 26').length === 3, null, { timeout: 9000 }); const q = await sw(); near(q[2].at - q[1].at, 4 * sp - 40, 40, 'nur Vorzähler'); await pg.click('#back');
  // Neu geladen: Einstellung bleibt, die Verbindung steht wieder nach einem Klick
  await pg.reload(); await pg.waitForTimeout(300); await pg.click('#piano'); await pg.waitForTimeout(300); A.equal(await pg.evaluate(() => KL.roland.on), true); A.deepEqual(pg.errs, []);

  // Freigabe abgelehnt: Üben geht weiter, die App klickt selbst
  const no = await open(true); await enable(no); A.match(await no.textContent('#s-rolm'), /erlaubt die Steuerung/); A.equal(await no.evaluate(() => KL.midiIn.state), 'on'); await no.click('#s-ok');
  await no.click('[data-open="ode-bass"]'); await no.waitForSelector('#score svg'); await no.click('[data-mode="play"]'); await no.waitForTimeout(300); await no.evaluate(() => { window.clicks = 0; KL.audio.click = () => clicks++; }); await no.click('#run'); await no.waitForFunction(() => clicks > 2); A.equal(await no.evaluate(() => log.length), 0); A.deepEqual(no.errs, []);

  // Klavier antwortet gar nicht oder startet sein Metronom nicht: Die App klickt alle Viertel, die Eins betont
  for (const fault of ['antwortlos', 'stumm']) {
    const q = await open(false, fault); await enable(q); await q.click('#s-ok'); await q.click('[data-open="ode-bass"]'); await q.waitForSelector('#score svg'); await q.click('[data-mode="play"]'); await q.waitForTimeout(400);
    A.match(await q.textContent('#metro-src'), fault === 'stumm' ? /Klavier/ : /App/); await q.evaluate(() => { window.clicks = []; KL.audio.click = (t, s) => clicks.push([t, s]); }); await q.click('#run'); await q.waitForFunction(() => clicks.length >= 8, null, { timeout: 15000 });
    const k = await q.evaluate(() => clicks), step = k[1][0] - k[0][0]; k.slice(1).forEach((x, i) => near(x[0] - k[i][0], step, .01, fault + ' Abstand')); const first = k.findIndex(x => x[1]); A.equal(first, fault === 'stumm' ? 3 : 0); k.slice(first).forEach((x, i) => A.equal(x[1], i % 4 === 0));
    A.match(await q.textContent('#metro-src'), /App/); A.deepEqual(q.errs, []); await q.close(); console.log(fault, 'in Ordnung');
  }
  console.log('Roland-Metronom in Ordnung'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
