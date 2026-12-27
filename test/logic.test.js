const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
for (const f of ['theory', 'content', 'engine']) (0, eval)(fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8'));
const K = globalThis.KL;
const all = () => [...K.items, ...[1, 2, 3, 4].flatMap(l => Array.from({ length: 40 }, (_, s) => K.sightread(l, s * 7919 + 1)))];

test('jeder Takt ist voll, alles liegt auf 49 Tasten (36 bis 84)', () => {
  for (const p of all()) p.bars.forEach((b, i) => { for (const h of ['r', 'l']) {
    A.equal(b[h].reduce((a, e) => a + e.d, 0), p.ts, `${p.id} Takt ${i + 1} ${h}`);
    for (const e of b[h]) { A.ok(K.DUR[e.d], p.id + ' Dauer ' + e.d); for (const n of e.n) { const m = K.midi(n); A.ok(m >= 36 && m <= 84, p.id + ' ' + n); } if (e.f) A.equal(e.f.length, e.n.length, p.id); }
  } });
});
test('Hände überkreuzen sich nicht und treffen nie dieselbe Taste', () => {
  for (const p of all()) { const by = {}; for (const n of K.flatten(p)) (by[n.t] ??= { r: [], l: [] })[n.hand].push(n.midi);
    for (const [t, x] of Object.entries(by)) if (x.r.length && x.l.length) A.ok(Math.max(...x.l) < Math.min(...x.r), `${p.id} Schlag ${t}: ${x.l} / ${x.r}`); }
});
test('Akkorde werden richtig geschrieben', () => {
  const n = s => K.parseChord(s).tones.map(t => t.name).join(' ');
  A.equal(n('D'), 'd f# a'); A.equal(n('Bb'), 'bb d f'); A.equal(n('Cm7'), 'c eb g bb'); A.equal(n('H'), 'b d# f#'); A.equal(n('F#m'), 'f# a c#'); A.equal(K.parseChord('D/F#').bass.name, 'f#'); A.equal(K.parseChord('Xy'), null);
});
test('eigene Akkordfolgen', () => {
  A.deepEqual(K.readChords('C G Am F').chords, 'C | G | Am | F'); A.deepEqual(K.readChords('C G | Foo').bad, ['Foo']);
  for (const pattern of Object.keys(K.PATTERNS)) for (const ts of [3, 4]) for (const c of ['D | A/C# | Bm7 | G D', 'Ebmaj7 | Cm | Ab | Bb7sus4', 'F#m | B7 | E | G#dim', 'C | Gsus4 G | Cadd9 | C6 Am G F']) {
    const p = K.custom({ id: 'x', title: 't', chords: c, ts, tempo: 80, pattern });
    p.bars.forEach(b => { for (const h of ['r', 'l']) { A.equal(b[h].reduce((a, e) => a + e.d, 0), ts); b[h].forEach(e => { A.ok(K.DUR[e.d]); e.n.forEach(n => { const m = K.midi(n); A.ok(m >= 36 && m <= 84, n); }); }); } });
  }
});
test('Warte-Modus: Akkord, falscher Ton, Legato-Vorgriff', () => {
  const N = (t, midi) => ({ t, midi, bar: 0, hand: 'r' });
  const w = new K.Wait([N(0, 60), N(0, 64), N(1, 65), N(2, 65)]);
  A.equal(w.on(60).type, 'ok'); A.equal(w.on(61).type, 'wrong'); A.equal(w.on(64).type, 'step'); A.equal(w.on(65).type, 'step');
  A.equal(w.i, 2, 'gehaltener Ton löst die Wiederholung nicht aus'); w.off(65); A.equal(w.on(65).type, 'step'); A.ok(w.done);
  A.equal(w.result().score, 67); A.equal(w.result().wrong, 1);
  const v = new K.Wait([N(0, 60), N(0, 64), N(1, 65)]); v.on(60); A.equal(v.on(65).type, 'early'); A.equal(v.on(64).steps.length, 2); A.ok(v.done); A.equal(v.result().score, 100);
});
test('Durchspielen: Treffer, zu spät, falsch, ausgelassen', () => {
  const N = (t, midi, bar) => ({ t, midi, bar, hand: 'r' });
  const p = new K.Play([N(0, 60, 0), N(1, 62, 0), N(2, 64, 0), N(4, 65, 1)], .75);
  A.equal(p.on(60, -2).type, 'before'); p.on(60, .02); p.on(62, .75 + .15); p.on(63, 1.5);
  A.equal(p.missedUntil(2).length, 1); p.on(65, 3); const r = p.result();
  A.deepEqual([r.hit, r.wrong, r.missed, r.late, r.score, r.inTime], [3, 1, 1, 1, 60, 67]); A.deepEqual(K.weakSpot(r, 0, 3), [0, 1]);
});
test('Lektion hat die volle Dauer und gültige Stücke', () => {
  for (const m of [15, 30, 45]) { const l = K.makeLesson(m, K.items, [], {}, Date.now()); A.equal(l.reduce((a, b) => a + b.min, 0), m); l.forEach(b => A.ok(b.id === 'blatt' || K.items.find(i => i.id === b.id))); }
});
test('Temposteigerung: langsam beginnen, in Zehnerschritten bis zum Ziel', () => {
  const run = (stage, goal) => { const r = [K.rampStart(stage, goal)]; for (let v; (v = K.rampNext(r.at(-1), goal)); ) r.push(v); return r; };
  A.deepEqual(run(0, 1), [.6, .7, .8, .9, 1]); A.deepEqual(run(4, 1), [.6, .7, .8, .9, 1]); A.deepEqual(run(5, 1), [.8, .9, 1]); A.deepEqual(run(6, 1.2), [.8, .9, 1, 1.1, 1.2]); A.deepEqual(run(6, .6), [.4, .5, .6]);
  A.equal(K.rampNext(1.1, 1), null); A.deepEqual([.6, .7, .8, .9, 1, 1.1].map(K.stageAt), [3, null, 4, null, 5, null]);
});
