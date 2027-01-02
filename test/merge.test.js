// node --test test/merge.test.js
const test = require('node:test'), A = require('node:assert'); globalThis.KL = {}; require('../src/merge.js');
let n = 0; const id = () => 'n' + ++n, song = (id, title = id, pages = []) => ({ o: { id, title }, pages });
const P = (id, name, x = {}) => ({ id, name, own: [], prog: {}, goal: {}, log: {}, minutes: 30, readN: 0, ...x });
// Gerät nachstellen: hält seinen Stand und gleicht mit der gemeinsamen Ablage ab
const world = () => { const w = { doc: null, dev: (name, profs) => { const d = { profs, base: null, sync(lost) { const m = KL.merge.all(d.profs, w.doc, d.base, name, id); if (!m.same) w.doc = JSON.parse(JSON.stringify(m.doc)); if (!lost) { d.profs = JSON.parse(JSON.stringify(m.keep)); d.base = m.base; } return m; }, p: name => d.profs.find(p => p.name === name) }; return d; } }; return w; };
const titles = p => p.own.map(e => e.o.title).sort();

test('neues Gerät bekommt Profile und Stücke, das leere Profil verschwindet', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { own: [song('x')], prog: { x: { stage: 2, last: 5 } } }), P('2', 'Mia')]), b = w.dev('b', [P('1', '')]);
  a.sync(); b.sync(); A.deepEqual(b.profs.map(p => p.name), ['Anna', 'Mia']); A.deepEqual(titles(b.p('Anna')), ['x']); A.equal(b.p('Anna').prog.x.stage, 2); A.ok(a.sync().same); A.ok(b.sync().same);
});
test('gleicher Name findet zusammen, auch wenn die Reihenfolge anders ist', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { own: [song('x')] }), P('2', 'Mia', { own: [song('y')] })]), b = w.dev('b', [P('1', 'mia', { own: [song('z')] }), P('7', 'Anna')]);
  a.sync(); b.sync(); a.sync(); A.equal(b.profs.length, 2); A.equal(b.profs.find(p => p.own.some(e => e.o.id === 'z')).id, '1'); A.deepEqual(titles(a.profs[1]), ['y', 'z']); A.deepEqual(titles(a.p('Anna')), ['x']);
});
test('löschen und umbenennen wandern weiter, eine Änderung schlägt ein Löschen', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { own: [song('x'), song('y')] })]), b = w.dev('b', [P('1', '')]); a.sync(); b.sync();
  a.profs[0].own = a.profs[0].own.filter(e => e.o.id !== 'x'); a.profs[0].name = 'Anne'; a.sync(); b.sync(); A.deepEqual(titles(b.p('Anne')), ['y']);
  a.profs[0].own = []; a.sync(); b.profs[0].own[0].o.title = 'neu'; b.sync(); a.sync(); A.deepEqual(titles(a.profs[0]), ['neu']);
});
test('auf beiden Geräten geändert: beide Fassungen bleiben, auch nach einem Abbruch nur einmal', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { own: [song('x')] })]), b = w.dev('b', [P('1', 'Anna')]); a.sync(); b.sync();
  a.profs[0].own[0].o.title = 'A'; b.profs[0].own[0].o.title = 'B'; a.sync(); b.sync(true); b.sync(true); b.sync(); a.sync(); A.deepEqual(titles(a.profs[0]), ['A', 'B (Kopie)']); A.deepEqual(titles(b.profs[0]), ['A', 'B (Kopie)']);
});
test('Übezeit zählt zusammen und nie doppelt', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { log: { t: 100 } })]), b = w.dev('b', [P('1', 'Anna', { log: { t: 30 } })]);
  a.sync(); b.sync(true); b.sync(); a.sync(); a.sync(); A.equal(a.profs[0].log.t, 130); A.equal(b.profs[0].log.t, 130);
  a.profs[0].log.t += 10; b.profs[0].log.t += 5; a.sync(); b.sync(); a.sync(); A.equal(a.profs[0].log.t, 145); A.equal(b.profs[0].log.t, 145);
});
test('Fortschritt: das später Geübte gilt', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { prog: { x: { stage: 1, last: 9 } } })]), b = w.dev('b', [P('1', 'Anna', { prog: { x: { stage: 3, last: 4 } } })]); a.sync(); b.sync(); A.equal(b.profs[0].prog.x.last, 9);
});
test('Profil löschen gilt überall, das letzte bleibt', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna'), P('2', 'Mia', { own: [song('x')] })]), b = w.dev('b', [P('1', '')]); a.sync(); b.sync();
  a.profs = a.profs.filter(p => p.name !== 'Mia'); a.sync(); A.equal(b.sync().drop.length, 1); A.deepEqual(b.profs.map(p => p.name), ['Anna']); A.equal(w.doc.profiles.length, 1);
});
test('leere oder zurückgesetzte Ablage löscht auf den Geräten nichts', () => {
  const w = world(), a = w.dev('a', [P('1', 'Anna', { own: [song('x')], log: { t: 100 } })]), b = w.dev('b', [P('1', '')]); a.sync(); b.sync(); b.profs[0].log.t += 20; b.sync(); a.sync(); const old = w.doc;
  a.profs[0].own.push(song('y')); a.sync(); b.sync(); w.doc = old; a.sync(); A.deepEqual(titles(a.profs[0]), ['x', 'y']); b.sync(); A.deepEqual(titles(b.profs[0]), ['x', 'y']);
  w.doc = null; b.sync(); a.sync(); A.equal(a.profs.length, 1); A.deepEqual(titles(a.profs[0]), ['x', 'y']); A.equal(w.doc.profiles.length, 1);
  b.sync(); A.equal(a.profs[0].log.t, 120); A.equal(b.profs[0].log.t, 120); A.ok(a.sync().same); A.ok(b.sync().same);
});
