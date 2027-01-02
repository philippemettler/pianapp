// Noten von Hand berichtigen: Notenwerte, Verschieben, neue Töne
const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
globalThis.KL = {}; (0, eval)(fs.readFileSync(path.join(__dirname, '../src/edit.js'), 'utf8'));
const E = globalThis.KL.edit, d = { bars: [[1920, '4/4', 2]] }, L = (...x) => x.map(([m, on, len, v]) => [m, on * 480, len * 480, 0, ...(v ? [v] : [])]), S = l => l.map(n => [n[0], n[1] / 480, n[2] / 480]), vier = () => L([60, 0, 1], [62, 1, 1], [64, 2, 1], [65, 3, 1], [67, 4, 1]);

test('Notenwert: länger nimmt dem nächsten Ton Zeit, wenn der Takt voll ist', () => { const l = vier(); A.ok(E.value(d, l, l[0], 1.5)); A.deepEqual(S(l), [[60, 0, 1.5], [62, 1.5, .5], [64, 2, 1], [65, 3, 1], [67, 4, 1]]); });
test('Notenwert: kürzer zieht nach, länger schiebt in die Pause', () => {
  const l = vier(); E.value(d, l, l[0], .5); A.deepEqual(S(l), [[60, 0, .5], [62, .5, 1], [64, 1.5, 1], [65, 2.5, 1], [67, 4, 1]]);
  E.value(d, l, l[1], 1.5); A.deepEqual(S(l), [[60, 0, .5], [62, .5, 1.5], [64, 2, 1], [65, 3, 1], [67, 4, 1]]);
});
test('Notenwert: ohne Platz bleibt alles, wie es ist', () => { const l = vier(), v = S(l); A.equal(E.value(d, l, l[0], 2), null); A.equal(E.value(d, l, l[3], 2), null); A.deepEqual(S(l), v); });
test('Notenwert: Akkord ändert sich gemeinsam, andere Stimme bleibt', () => { const l = L([48, 0, 4, 2], [60, 0, 1, 1], [64, 0, 1, 1], [62, 1, 1, 1]); E.value(d, l, l[1], 2); A.deepEqual(S(l), [[48, 0, 4], [60, 0, 2], [64, 0, 2], [62, 2, 1]]); });
test('Notenwert: gehaltener Ton in derselben Spur verschiebt nichts', () => { const l = L([48, 0, 4], [60, 0, 1], [62, 1, 1]); E.value(d, l, l[0], 2); A.deepEqual(S(l), [[48, 0, 2], [60, 0, 1], [62, 1, 1]]); });
test('Verschieben bleibt im Takt und überdeckt nichts', () => {
  const l = L([60, 0, 1], [62, 1, 1]); A.equal(E.move(d, l, l[0], -.5), null); A.equal(E.move(d, l, l[1], -.5), null);
  E.move(d, l, l[0], .5); A.deepEqual(S(l), [[60, .5, 1], [62, 1.5, 1]]); E.move(d, l, l[0], -.5); A.deepEqual(S(l), [[60, 0, 1], [62, 1.5, 1]]);
});
test('Einfügen: Pause füllen, Ton teilen, Akkord ergänzen', () => {
  let l = L([60, 0, 1], [62, 2, 2]); E.insert(d, l, 64, 480); A.deepEqual(S(l), [[60, 0, 1], [64, 1, 1], [62, 2, 2]]);
  E.insert(d, l, 65, 3 * 480); A.deepEqual(S(l).slice(2), [[62, 2, 1], [65, 3, 1]]); E.insert(d, l, 67, 0); A.deepEqual(S(l).slice(0, 2), [[60, 0, 1], [67, 0, 1]]);
  A.equal(E.insert(d, l, 67, 0), null); A.ok(E.insert(d, l = [], 60, 1920)); A.deepEqual(S(l), [[60, 4, 1]]);
});
test('Tippstelle rastet ein', () => { const l = L([60, 0, 1], [62, 1.5, .5]); for (const [t, x] of [[.1, 0], [.85, 1], [1.4, 1.5], [2.5, 2.5], [3.9, 3.5], [4.1, 4]]) A.equal(E.snap(d, l, t * 480) / 480, x, 'bei ' + t); });
test('Tonhöhe folgt der Tonart', () => {
  A.equal(E.step(64, 1, 0), 65); A.equal(E.step(64, 1, 1), 66); A.equal(E.step(61, -1, 0), 60); A.equal(E.step(60, 7, -1), 72); A.equal(E.step(108, 1, 0), 108);
  A.equal(E.natural(28, 0), 60); A.equal(E.natural(38, 0), 77); A.equal(E.natural(38, 1), 78); A.equal(E.natural(34, -1), 70); A.equal(E.natural(26, 0), 57);
  A.deepEqual([60, 61, 63, 66, 68, 70, 71].map(m => E.name(m, 0)), ['C', 'C♯', 'E♭', 'F♯', 'G♯', 'B', 'H']); A.equal(E.name(68, -3), 'A♭');
});
test('Achteltriole', () => { const l = L([60, 0, 1], [62, 1, 1]); for (let i = 0; i < 2; i++) E.value(d, l, l[i], 1 / 3); A.deepEqual(l.map(n => [n[1], n[2]]), [[0, 160], [160, 160]]); });
const M = (bars, l, sig) => { const r = E.meter({ bars, tracks: [{ n: l }], chords: [[0, 'C']] }, sig); return [r.bars, S(r.tracks[0].n).map(n => n.slice(1)), r.to]; };
test('Taktart: leere Enden abschneiden, sonst neu einteilen', () => {
  A.deepEqual(M([[1920, '4/4', 2]], L([60, 0, 1], [60, 1, 2], [60, 4, 3]), '3/4'), [[[1440, '3/4', 2]], [[0, 1], [1, 2], [3, 3]], 1]);
  A.deepEqual(M([[1920, '4/4', 2]], L(...[0, 1, 2, 3, 4, 5].map(t => [60, t, 1])), '3/4'), [[[1440, '3/4', 2]], [0, 1, 2, 3, 4, 5].map(t => [t, 1]), 1]);
  A.deepEqual(M([[1440, '3/4', 4]], L(...[0, 4, 8].map(t => [60, t, 4])), '4/4'), [[[1920, '4/4', 3]], [[0, 4], [4, 4], [8, 4]], 2]);
});
test('Taktart: Auftakt bleibt vor dem ersten Taktstrich', () => {
  A.deepEqual(M([[1920, '4/4', 2]], L([60, 3, 1], [60, 4, 3]), '3/4'), [[[1440, '3/4', 2]], [[2, 1], [3, 3]], 1]);
  A.deepEqual(M([[1920, '4/4', 3]], L([60, 3, 1], ...[4, 5, 6, 7, 8, 9].map(t => [60, t, 1])), '3/4'), [[[1440, '3/4', 3]], [2, 3, 4, 5, 6, 7, 8].map(t => [t, 1]), 2]);
  A.deepEqual(M([[480, '1/4', 1], [1440, '3/4', 1]], L([60, 0, 1], [60, 1, 3]), '4/4'), [[[1920, '4/4', 2]], [[3, 1], [4, 3]], 1]);
});

// ---------- Takt für Takt ----------
const song = () => ({ bars: [[1920, '4/4', 3]], chords: [[1920, 'G']], doubt: [3], tracks: [{ name: 'r', n: L([60, 0, 1], [62, 3, 2], [64, 5, 1], [65, 8, 4]) }] });
test('Zuordnen: gelesene Takte auf die Takte im Foto, fehlende bleiben leer', () => {
  const x = E.remap(song(), [0, null, 1, 2], '4/4'); A.deepEqual(x.bars, [[1920, '4/4', 4]]); A.deepEqual([x.from, x.to], [0, 3]);
  A.deepEqual(S(x.tracks[0].n), [[60, 0, 1], [62, 3, 1], [64, 9, 1], [65, 12, 4]]); A.deepEqual(x.chords, [[8 * 480, 'G']]); A.deepEqual(x.doubt, [4]);
  A.deepEqual(S(E.remap(song(), [0, 1, 2], '4/4').tracks[0].n), [[60, 0, 1], [62, 3, 2], [64, 5, 1], [65, 8, 4]]); // übergebundener Ton bleibt ganz
  A.deepEqual(S(E.remap(song(), [0, 1, 2], '3/4').tracks[0].n), [[60, 0, 1], [64, 4, 1], [65, 6, 3]]);
  A.deepEqual(E.remap({ bars: [[1920, '4/4', 1]], tracks: [{ n: [] }] }, [null, null], '3/4').bars, [[1440, '3/4', 2]]);
});
test('Andere Tonart: gleicher Platz auf den Linien, eigene Vorzeichen bleiben', () => {
  const m = l => l.map(n => n[0]); A.deepEqual(m(E.rekey(L([65, 0, 1], [60, 1, 1], [61, 2, 1]), 0, 2)), [66, 61, 61]); A.deepEqual(m(E.rekey(L([66, 0, 1], [71, 1, 1]), 1, -1)), [65, 70]);
});
test('Anderer Schlüssel: zwölf Stufen verschoben', () => { const m = l => l.map(n => n[0]); A.deepEqual(m(E.reclef(L([64, 0, 1], [77, 1, 1], [66, 2, 1]), -12, 0)), [43, 57, 46]); A.deepEqual(m(E.reclef(L([43, 0, 1]), 12, 0)), [64]); });
test('Auftakt: Töne des ersten Takts ans Ende und zurück', () => {
  const x = { bars: [[1920, '4/4', 2]], tracks: [{ n: L([60, 0, 1], [62, 1, .5], [64, 4, 1]) }, { n: [] }] }, t = E.upbeat(x, true); A.deepEqual(S(t[0].n), [[60, 2.5, 1], [62, 3.5, .5], [64, 4, 1]]);
  A.deepEqual(S(E.upbeat({ ...x, tracks: t }, false)[0].n), S(x.tracks[0].n));
});
