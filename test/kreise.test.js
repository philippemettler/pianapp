// Kreisnoten auf nachgestellten Fotos: gezeichnetes Blatt, schräg und perspektivisch aufgenommen, mit Schatten und Rauschen
const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
for (const f of ['theory', 'content', 'engine', 'omr', 'import', 'circles']) (0, eval)(fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8'));
const C = globalThis.KL.circles, { SONG, draw } = require('./kreise.js');
const read = (o, song = SONG) => { const p = C.find(draw(song, o)); return { p, k: C.sheet([p]) }; }, steps = k => k.rows.map(r => r.notes.map(n => n.s)), want = SONG.map(r => r.flat().map(n => n[0]));

for (const [name, o] of Object.entries({
  'gerade': {}, 'nach links gedreht': { rot: -4 }, 'nach rechts gedreht': { rot: 4 }, 'perspektivisch': { persp: .18, rot: 1.5 }, 'mit Schatten': { shade: .55 }, 'klein und körnig': { scale: .6, noise: 14 },
  'hohle Kreise': { style: 'hohl' }, 'schwarze Kreise': { style: 'schwarz' }, 'bunte Kreise': { style: 'bunt' }
})) test('Kreise: ' + name, () => { const { p, k } = read(o); A.equal(p.circles, true); A.deepEqual(steps(k), want); A.deepEqual(p.rows.map(r => r.bars.length), SONG.map(r => r.length + 1)); });

test('Kreise: Kreuz heisst anschlagen, ohne Kreuz halten; farbig ist die schwarze Taste', () => {
  const { k } = read({ rot: 2 }), d = C.piece(k); A.equal(k.empty, 'hold'); A.equal(k.tint, -1); A.equal(d.key, -1); A.deepEqual(d.bars, [[1920, '4/4', 6]]); A.deepEqual(d.roles, ['r']);
  const n = d.tracks[0].n.map(x => [x[0], x[1] / 480, x[2] / 480]); A.deepEqual(n.slice(0, 8), [[69, 0, 1], [69, 1, 1], [69, 2, 2], [69, 4, 1], [72, 5, 1], [65, 6, 1], [67, 7, 1], [69, 8, 4]]); A.deepEqual(n.at(-1), [65, 20, 3]); A.ok(n.some(x => x[0] === 70) && !n.some(x => x[0] === 71));
  A.equal(C.song({ ...k, empty: 'play' }).tracks[0].n.length, SONG.flat(2).length); A.equal(C.song({ ...k, empty: 'rest' }).tracks[0].n.length, SONG.flat(2).filter(x => x[1]).length);
  A.ok(C.song({ ...k, tint: 0 }).tracks[0].n.some(x => x[0] === 71)); A.equal(C.song({ ...k, clef: 'f' }).tracks[0].n[0][0], 48);
  A.ok(globalThis.KL.flatten(globalThis.KL.imported({ ...d, id: 'x' })).length === n.length);
});
test('Kreise: bunte Blätter verschieben keine Töne', () => { const { k } = read({ style: 'bunt' }); A.equal(k.tint, 0); A.equal(k.empty, 'play'); });
test('Kreise: Zweiklang und Dreivierteltakt', () => {
  const { k } = read({}, [[[[0], [2], [4]], [[[1, 5]], [3], [6]], [[7], [5], [3]]]]); const d = C.song(k); A.deepEqual(d.bars, [[1440, '3/4'], [1440, '3/4'], [1440, '3/4']]); A.equal(d.tracks[0].n.filter(n => n[1] === 1440).length, 2);
});
test('Kreise: leeres Papier und Text ergeben nichts', () => { A.equal(C.find(draw([], {})).circles, false); A.equal(C.find(draw([[[], []]], {})).circles, false); });
test('Lage: querliegende Blätter werden erkannt', () => {
  const m = draw(SONG, { rot: 2, shade: .3 }), q = { data: new Uint8ClampedArray(m.data.length), width: m.height, height: m.width }; for (let y = 0; y < m.height; y++) for (let x = 0; x < m.width; x++) for (let c = 0; c < 4; c++) q.data[(x * q.width + q.width - 1 - y) * 4 + c] = m.data[(y * m.width + x) * 4 + c];
  const a = C.turn(m); A.equal(a.turn, 0); A.ok(a.box[1] < .19 && a.box[3] > .57 && a.box[3] < .9); A.equal(C.turn(q).turn % 2, 1); A.equal(C.turn(draw([], {})).box, null);
});
