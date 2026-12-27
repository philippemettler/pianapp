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
test('Foto: fehlende Punktierung wird ergänzt, ein zu kurzer Takt gilt als unsicher', () => {
  const n = (s, d, st) => `<note><pitch><step>${s}</step><octave>${st > 1 ? 3 : 4}</octave></pitch><duration>${d}</duration><voice>${st}</voice><staff>${st}</staff></note>`, bar = (i, r) => `<measure number="${i}">${i > 1 ? '' : '<attributes><divisions>2</divisions><time><beats>4</beats><beat-type>4</beat-type></time><staves>2</staves></attributes>'}${n(...r[0], 1)}<backup><duration>${r[0][1]}</duration></backup>${n('C', 8, 2)}<backup><duration>${8 - r[0][1]}</duration></backup>${r.slice(1).map(x => n(...x, 1)).join('')}</measure>`;
  const voll = [['E', 2], ['D', 2], ['C', 2], ['E', 2]], d = K.imports.readPhotos([`<score-partwise><part-list><score-part id="P1"><part-name/></score-part></part-list><part id="P1">${[voll, [['E', 2], ['D', 1], ['C', 2], ['E', 2]], [['D', 1], ['C', 2], ['C', 2]], voll].map((r, i) => bar(i + 1, r)).join('')}</part></score-partwise>`]);
  A.deepEqual(d.tracks[0].n.filter(x => x[1] >= 1920 && x[1] < 3840).map(x => [x[1] - 1920, x[2]]), [[0, 720], [720, 240], [960, 480], [1440, 480]]); A.deepEqual(d.doubt, [3]);
});
