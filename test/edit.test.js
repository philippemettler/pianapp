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
