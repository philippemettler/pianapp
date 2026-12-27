// Ergebnis des Notenlesers (echte Ausgabe zum Foto von „Abendlicht“, Begleitung) richtig in Takte setzen
const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
for (const f of ['theory', 'content', 'engine', 'omr', 'import']) (0, eval)(fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8'));
const K = globalThis.KL, xml = fs.readFileSync(path.join(__dirname, 'foto/abendlicht.musicxml'), 'utf8'), key = (xs, off = 0) => xs.map(x => [Math.round((x.t + off) * 100), x.midi, x.hand].join()).sort();
const piece = K.items.find(i => i.id === 'abend-begl'), notes = d => key(K.flatten(K.imported({ ...d, id: 'x' })));

test('Foto: verschieden lange Noten der Hände und die Taktart stimmen', () => {
  A.match(xml, /<beats>6<\/beats>/, 'der Notenleser nennt eine falsche Taktart'); const d = K.imports.readPhotos([xml]);
  A.deepEqual(d.bars, [[1920, '4/4', 16]]); A.equal(d.doubt, undefined); A.deepEqual(d.roles, ['r', 'l']); A.deepEqual(notes(d), key(K.flatten(piece)));
});
test('Foto: mehrere Seiten ergeben ein Stück', () => {
  const d = K.imports.readPhotos([xml, xml]); A.deepEqual(d.bars, [[1920, '4/4', 32]]); A.deepEqual(notes(d), [...key(K.flatten(piece)), ...key(K.flatten(piece), 64)].sort());
});
test('Foto: ohne Noten kommt eine klare Meldung', () => { A.throws(() => K.imports.readPhotos(['<score-partwise><part-list/><part id="P1"><measure number="1"/></part></score-partwise>']), e => e.user && /keine/.test(e.message)); });
