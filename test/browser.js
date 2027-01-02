// Spielt die App mit einem simulierten MIDI-Keyboard durch. PW=<Pfad zu playwright-core> CHROME=<Browser> node test/browser.js [Bildordner]
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), A = require('assert');
const shots = process.argv[2];
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--autoplay-policy=no-user-gesture-required'] });
  const pg = await b.newPage({ viewport: { width: 1366, height: 768 } }), errs = [];
  pg.on('pageerror', e => errs.push(e.stack)); pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await pg.addInitScript(() => {
    window.fakeIn = n => ({ name: n, type: 'input', state: 'connected', open: async () => {}, onmidimessage: null });
    window.K1 = fakeIn('KONTROL S49 MK3 Main'); window.K2 = fakeIn('KONTROL S49 MK3 DAW');
    navigator.requestMIDIAccess = async () => ({ inputs: new Map([['1', K1], ['2', K2]]), onstatechange: null });
    window.send = (n, v, at) => K1.onmidimessage({ data: [v ? 0x90 : 0x80, n, v], timeStamp: at ?? performance.now() });
  });
  const shot = async n => shots && pg.screenshot({ path: path.join(shots, n + '.png') });
  await pg.goto('file://' + path.resolve(__dirname, '../dist/klavierstunde.html'));
  await pg.waitForTimeout(400);
  console.log('Sicherer Kontext über file://:', await pg.evaluate(() => isSecureContext));
  await pg.click('#piano'); await pg.waitForTimeout(200); await shot('1-heute');
  A.equal(await pg.textContent('#piano'), 'KONTROL S49 MK3 Main'); A.ok(await pg.evaluate(() => !K2.onmidimessage && KL.audio.sound));

  // Warte-Modus: absichtlich ein Fehler, danach alles richtig
  await pg.click('#nav a[href="#stuecke"]'); await shot('2-stuecke'); await pg.click('[data-open="ode-bass"]'); await pg.waitForSelector('#score svg'); await pg.waitForTimeout(300);
  await pg.evaluate(() => { send(61, 80); }); await pg.waitForTimeout(80); await shot('3-warten-fehler'); const m = await pg.textContent('#msg'); console.log('Meldung:', m); A.match(m, /gesucht ist E/);
  const wait = (id, hands) => pg.evaluate(async ([id, hands]) => { const p = KL.items.find(i => i.id === id), by = new Map(); for (const n of KL.flatten(p).filter(n => hands.includes(n.hand))) by.set(n.t, [...(by.get(n.t) || []), n.midi]);
    for (const [, ns] of [...by].sort((a, b) => a[0] - b[0])) { ns.forEach(n => send(n, 80)); ns.forEach(n => send(n, 0)); } }, [id, hands]);
  await pg.evaluate(() => send(61, 0)); await wait('ode-bass', 'r'); await pg.waitForSelector('.result');
  console.log('Rechts:', await pg.textContent('.result b')); await shot('4-ergebnis'); await pg.click('.result .main'); await pg.waitForTimeout(400);
  await wait('ode-bass', 'l'); await pg.waitForSelector('.result'); await pg.click('.result .main'); await pg.waitForTimeout(400);
  await wait('ode-bass', 'rl'); await pg.waitForSelector('.result'); A.equal(await pg.evaluate(() => JSON.parse(localStorage['klavierstunde.v1']).prog['ode-bass'].stage), 3);
  await pg.click('.result .main'); await pg.waitForTimeout(400);

  // Durchspielen in Echtzeit: Takte 1 bis 2, ein falscher, ein ausgelassener und ein später Ton
  await pg.selectOption('#to', { value: '1' }); await pg.waitForTimeout(300); await pg.selectOption('#spd', '1.1'); await pg.waitForTimeout(300);
  await pg.evaluate(() => { const o = KL.audio.click; window.clicks = []; KL.audio.click = (t, s) => { clicks.push(t); o(t, s); }; }); await pg.click('#run');
  await pg.waitForFunction(() => clicks.length >= 1);
  await pg.evaluate(() => { const p = KL.items.find(i => i.id === 'ode-bass'), sp = 60 / Math.round(p.tempo * 1.1), first = clicks[0], c = KL.audio; const ns = KL.flatten(p).filter(n => n.bar < 2);
    ns.forEach((n, i) => { if (i === 3) return; const when = first + (4 + n.t) * sp + (i === 5 ? .16 : .01), midi = i === 7 ? n.midi + 1 : n.midi;
      const iv = setInterval(() => { if (c.heard() >= when) { clearInterval(iv); send(midi, 90); setTimeout(() => send(midi, 0), 150); } }, 2); }); });
  await pg.waitForTimeout(3600); await shot('5-durchspielen'); await pg.waitForSelector('.result', { timeout: 15000 });
  const t = await pg.textContent('.result p'); console.log('Durchspielen:', await pg.textContent('.result b'), t); await shot('6-auswertung');
  A.match(t, /8 von 10 Tönen getroffen, 1 falsch, 2 ausgelassen/); A.match(t, /88 % der Treffer im Takt/);

  // Eigene Begleitung, Vorspielen, Notenbilder
  await pg.click('#nav a[href="#eigene"]'); await pg.fill('#o-ch', 'C Foo'); await pg.click('#o-go'); A.match(await pg.textContent('#o-err'), /Foo/);
  await pg.fill('#o-ch', 'Eb | Bb/D | Cm7 | Ab Bb'); await pg.fill('#o-t', '<b>Test'); await pg.selectOption('#o-p', 'ballade'); await shot('7-eigene'); await pg.click('#o-go'); await pg.waitForSelector('#score svg'); await pg.waitForTimeout(300); await pg.click('[data-h="rl"]'); await pg.waitForTimeout(300); await shot('8-eigene-noten');
  await pg.click('#demo'); await pg.waitForTimeout(1200); await shot('9-vorspielen');
  // Alle Stücke müssen sich zeichnen lassen
  const bad = await pg.evaluate(async () => { const box = document.createElement('div'); box.style.width = '1200px'; document.body.append(box); const e = []; for (const p of [...KL.items, ...[1, 2, 3, 4].map(l => KL.sightread(l, 99 + l))]) { try { const v = KL.score.render(box, p); const miss = KL.flatten(p).filter(n => !v.el(n)).length; if (miss) e.push(p.id + ' ohne Element: ' + miss); } catch (x) { e.push(p.id + ': ' + x.message); } } box.remove(); return e; }); A.deepEqual(bad, []);
  // Positionsstrich: in jeder Zeile gleich schnell, Takte gleicher Länge gleich breit, Strich trifft die Köpfe
  const uneven = await pg.evaluate(() => { const e = []; for (const width of [1240, 400]) { const box = document.createElement('div'); box.style.width = width + 'px'; document.body.append(box);
    for (const p of KL.items) { const v = KL.score.render(box, p), st = KL.starts(p), per = []; for (let t = 0; t < st.at(-1) - .06; t += .05) { const a = v.pos(t), b = v.pos(t + .05); if (a.y === b.y) per.push((b.x - a.x) / .05); }
      if (Math.max(...per) - Math.min(...per) > .01) e.push(`${p.id} ${width}: ${Math.min(...per)} bis ${Math.max(...per)}`);
      for (const n of KL.flatten(p)) { const x = v.pos(n.t).x, d = Math.min(...[...v.el(n).querySelectorAll('.vf-notehead')].map(h => { const b = h.getBBox(); return Math.abs(b.x + b.width / 2 - x); })); if (d > 8) { e.push(`${p.id} ${width}: Kopf ${d.toFixed(1)} neben dem Strich`); break; } } }
    box.remove(); } return e; }); A.deepEqual(uneven, []);
  // Auftakt und Taktwechsel: jeder Takt gleich breit
  const widths = await pg.evaluate(() => [1240, 800, 400].map(w => { const box = document.createElement('div'); box.style.width = w + 'px'; document.body.append(box); const p = KL.imported({ title: 'x', by: '', tempo: 80, key: 0, chords: [], bars: [[480, '1/4', 1], [1920, '4/4', 3], [2400, '5/4', 1], [1440, '3/4', 2]], from: 0, to: 6, roles: ['r'], tracks: [{ name: 'a', n: Array.from({ length: 24 }, (_, i) => [60 + i % 5, i * 480, 480]) }] }), v = KL.score.render(box, p), st = KL.starts(p), b = p.bars.map((_, i) => v.pos(st[i + 1] - 1e-6).x - v.pos(st[i]).x); box.remove(); return Math.max(...b) - Math.min(...b); })); A.ok(Math.max(...widths) < .1, 'Takte ungleich breit: ' + widths);
  for (const id of ['grace-begl', 'stille-akk', 'k-alberti', 'w-hanon1', 'b-synk-g', 'bach-original', 'gymno', 'kanon-2']) { await pg.goto('about:blank'); await pg.goto('file://' + path.resolve(__dirname, '../dist/klavierstunde.html#stuecke')); await pg.click(`[data-open="${id}"]`); await pg.waitForSelector('#score svg'); await pg.click('[data-h="rl"]'); await pg.waitForTimeout(400); await shot('s-' + id); }
  await pg.click('#nav a[href="#fortschritt"]'); await shot('a-fortschritt');
  // Lektion läuft bis zum Ende durch
  await pg.click('#nav a[href="#heute"]'); await pg.click('#go'); for (let i = 0; i < 5; i++) { await pg.waitForSelector('#score svg'); await pg.click('#next'); await pg.waitForTimeout(150); } A.match(await pg.textContent('h1'), /Geschafft/);
  await pg.setViewportSize({ width: 412, height: 860 }); await pg.waitForTimeout(400); await shot('b-handy'); A.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= 412), 'kein seitliches Scrollen');
  A.deepEqual(errs, []); console.log('Alles in Ordnung'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
