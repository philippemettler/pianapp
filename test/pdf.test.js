// PDF-Import: gelesene Töne gegen die Vorlage (MIDI aus LilyPond, MusicXML aus fixtures.js)
const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert'), R = f => fs.readFileSync(path.join(__dirname, f));
for (const f of ['theory', 'content', 'engine', 'pdfshapes', 'glyphs', 'glyphdata', 'omr', 'import']) (0, eval)(R(`../src/${f}.js`).toString());
const K = globalThis.KL, F = require('./fixtures.js'), read = (f, name = f) => K.imports.read(new Uint8Array(typeof f === 'string' ? R(f) : f), name);
let lib; K.pdfjs = () => lib ??= import('../vendor/pdf.min.mjs').then(async m => { await import('../vendor/pdf.worker.min.mjs'); return m; });
const notes = (d, len = true) => d.tracks.flatMap(t => t.n.map(n => [Math.round(n[1] / 20), n[0], ...(len ? [Math.round(n[2] / 20)] : [])])).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(String);

test('LilyPond: Triolen, Punkte, Stimmen, Schlüssel- und Tonartwechsel, Oktavzeichen, Klammern', async () => {
  const d = await read('pdf/uebung.pdf'), m = await read('pdf/uebung.mid');
  A.deepEqual([d.title, d.by, d.tempo, d.key, d.roles, d.doubt], ['Testblatt', 'Klavierstunde', 96, 1, ['r', 'l'], undefined]);
  A.deepEqual(d.bars, [[1920, '4/4', 8], [1440, '3/4', 4], [1440, '6/8', 2]]); A.deepEqual(notes(d), notes(m));
  K.imported({ ...d, id: 'x' });
});
test('MuseScore: gleiches Ergebnis wie die MusicXML-Vorlage', async () => {
  const d = await read('pdf/testlied.pdf'), x = await read(new TextEncoder().encode(F.demo)); A.equal(d.title, 'Testlied'); A.deepEqual(d.bars, x.bars); A.deepEqual(notes(d), notes(x));
});
test('Als MIDI speichern und wieder lesen', async () => {
  const d = await read('pdf/uebung.pdf'), m = await read(K.imports.toMidi(d), 'x.mid'); A.deepEqual([m.tempo, m.key, m.bars], [d.tempo, d.key, d.bars]); A.deepEqual(notes(m), notes(d)); A.deepEqual(m.tracks.map(t => t.name), d.tracks.map(t => t.name));
});
test('Scan, PDF ohne Noten und kaputtes PDF ergeben klare Meldungen', async () => {
  const pdf = (res, content) => { const o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', `<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]/Resources<<${res}>>/Contents 4 0 R>>`, `<</Length ${content.length}>>stream\n${content}\nendstream`, '<</Type/XObject/Subtype/Image/Width 1/Height 1/ColorSpace/DeviceGray/BitsPerComponent 8/Length 1>>stream\nA\nendstream']; let s = '%PDF-1.4\n'; const at = o.map((x, i) => { const p = s.length; s += `${i + 1} 0 obj${x}endobj\n`; return p; }), x = s.length; return Buffer.from(s + `xref\n0 6\n0000000000 65535 f \n${at.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`); };
  await A.rejects(read(pdf('/XObject<</I 5 0 R>>', 'q 200 0 0 200 0 0 cm /I Do Q'), 'a.pdf'), e => e.user && /Scan/.test(e.message));
  await A.rejects(read(pdf('', '10 10 m 100 10 l S'), 'a.pdf'), e => e.user && /keine Klaviernoten/.test(e.message));
  await A.rejects(read(Buffer.from('%PDF-1.7 kaputt'), 'a.pdf'), e => e.user && /beschädigt/.test(e.message));
});
