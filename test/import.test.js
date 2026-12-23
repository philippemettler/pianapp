const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
for (const f of ['theory', 'content', 'engine', 'import']) (0, eval)(fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8'));
const K = globalThis.KL, F = require('./fixtures.js'), enc = s => new TextEncoder().encode(s);
const load = async (u8, o = {}, name = 'x.mid') => { const d = await K.imports.read(typeof u8 === 'string' ? enc(u8) : u8, name); return { d, p: K.imported({ ...d, id: 'x', ...o }) }; };
const show = evs => evs.map(e => (e.n.join('+') || 'r') + ':' + e.w + (e.tup ? '3' : '') + (e.tie ? '~' : '')).join(' ');
const full = p => p.bars.forEach((b, i) => { for (const v of ['r', 'l', 'r2', 'l2']) if (b[v]) A.ok(Math.abs(b[v].reduce((a, e) => a + e.d, 0) - b.ts) < 1e-6, `Takt ${i + 1} ${v}`); });

test('MusicXML: Stimmen, Triolen, Haltebogen, Fingersatz, Akkorde', async () => {
  const { d, p } = await load(F.demo); full(p);
  A.deepEqual([d.title, d.by, d.tempo, p.key, d.roles], ['Testlied', 'A & B', 96, 'G', ['r', 'l']]);
  A.equal(show(p.bars[0].r), 'g4:q a4:83 b4:83 c5:83 d5:h'); A.equal(show(p.bars[1].r), 'd5:q~ f#4:q g4+b4:h');
  A.equal(show(p.bars[0].l), 'r:q b3:q d4:h'); A.equal(show(p.bars[0].l2), 'g2:w'); A.deepEqual(p.bars[0].r[0].f, [1]); A.deepEqual(p.bars[0].chords, [[0, 'G']]);
  const n = K.flatten(p).filter(x => x.midi === 74); A.equal(n.length, 1, 'übergebundener Ton nur einmal'); A.equal(n[0].d, 3);
});
test('MXL, UTF-16 und Fehlermeldungen', async () => {
  const c = '<container><rootfiles><rootfile full-path="a/b.xml"/></rootfiles></container>';
  A.equal((await load(F.zip([['META-INF/container.xml', c], ['a/b.xml', F.demo]]))).d.title, 'Testlied');
  A.equal((await load(new Uint8Array(Buffer.concat([Buffer.from([255, 254]), Buffer.from(F.demo, 'utf16le')])))).d.title, 'Testlied');
  for (const [x, re] of [['%PDF-1.4', /PDF/], ['Hallo', /kenne ich nicht/], ['<html></html>', /keine MusicXML/], [F.demo.slice(0, 900), /beschädigt/], [F.zip([['a.mscx', '<x/>']]), /MuseScore/], [F.midi([]), /keine Töne/], [F.midi([{ notes: [[60, 0, 1]] }]).slice(0, 12), /beschädigt/]])
    await A.rejects(load(x), e => e.user && re.test(e.message), String(re));
});
test('Wiederholungen und Klammern werden ausgespielt', async () => {
  const w = p => F.N(p + '4', 48, 'whole'), bl = (loc, x) => `<barline location="${loc}">${x}</barline>`, seq = async ms => (await load(F.xml(ms, { staves: 1 }))).p.bars.map(b => b.r[0].n[0][0]).join('');
  A.equal(await seq([w('C'), bl('left', '<repeat direction="forward"/>') + w('D'), bl('left', '<ending number="1" type="start"/>') + w('E') + bl('right', '<ending number="1" type="stop"/><repeat direction="backward"/>'), bl('left', '<ending number="2" type="start"/>') + w('F') + bl('right', '<ending number="2" type="stop"/>'), w('G')]), 'cdedfg');
  A.equal(await seq([w('C') + '<sound fine="yes"/>', w('D'), w('E') + '<sound dacapo="yes"/>']), 'cdec');
  A.equal(await seq([w('C'), '<sound segno="s"/>' + w('D') + '<sound tocoda="c"/>', w('E') + '<sound dalsegno="s"/>', '<sound coda="c"/>' + w('F')]), 'cdedf');
  A.equal(await seq([w('C') + bl('right', '<repeat direction="backward"/>'), w('D') + bl('right', '<repeat direction="backward" times="3"/>')]), 'ccddd');
});
test('MIDI: zwei Spuren, 6/8, Tempo und Tonart', async () => {
  const meta = [[0, 255, 0x58, 4, 6, 3, 24, 8], [0, 255, 0x51, 3, 0x0a, 0x2c, 0x2b], [0, 255, 0x59, 2, 0xff, 0]];
  const { d, p } = await load(F.midi([{ name: 'LH', notes: [[41, 0, 1.5], [48, 1.5, 1.5]] }, { name: 'RH', notes: [65, 67, 69, 70, 69, 67].map((m, i) => [m, i / 2, .5]) }], { meta })); full(p);
  A.deepEqual([d.tempo, p.key, d.roles, p.ts, p.bars[0].sig], [90, 'F', ['l', 'r'], 3, '6/8']); A.equal(show(p.bars[0].r), 'f4:8 g4:8 a4:8 bb4:8 a4:8 g4:8'); A.equal(show(p.bars[0].l), 'f2:qd c3:qd'); A.equal(K.pulse(p.bars[0]), 1.5);
});
test('MIDI: ungenaues Spiel wird lesbar, eine Spur wird auf zwei Hände verteilt', async () => {
  const j = [.02, -.015, .03, -.02, .01, .025, -.01, .015], notes = [60, 64, 67, 72, 71, 67, 64, 62].map((m, i) => [m + 7, Math.max(0, i / 2 + j[i]), .4]).concat([[43, 0, 1.9], [50, .01, 1.9], [48, 2.02, 1.8]]);
  const { d, p } = await load(F.midi([{ notes }])); full(p); A.deepEqual(d.roles, ['s']);
  A.ok(p.bars[0].r.every(e => e.w === '8' && e.n.length === 1), show(p.bars[0].r)); A.equal(show(p.bars[0].l), 'g2+d3:h c3:h');
});
test('49 Tasten: Töne wandern um Oktaven und jede Taste kommt nur einmal vor', async () => {
  const x = F.midi([{ name: 'RH', notes: [[96, 0, 1], [84, 0, 2], [60, 2, 1]] }, { name: 'LH', notes: [[24, 0, 4], [60, 2, 2]] }]), { d, p } = await load(x, { fold: true }); full(p);
  A.equal(K.imports.outside(d), 2); const n = K.flatten(p); A.ok(n.every(k => k.midi >= 36 && k.midi <= 84)); A.equal(n.filter(k => k.midi === 84).length, 1); A.equal(n.filter(k => k.midi === 60).length, 1);
  A.ok(K.flatten((await load(x, { fold: false })).p).some(k => k.midi === 96));
});
test('Mitspielende Stimme, Taktbereich und Stufen bei nur einer Hand', async () => {
  const mel = Array.from({ length: 16 }, (_, i) => [72, i, 1]), { p } = await load(F.midi([{ name: 'RH', notes: mel }, { name: 'Bass', ch: 1, notes: mel.map(([, t, d]) => [40, t, d]) }]), { roles: ['r', 'b'], from: 1, to: 2 });
  A.equal(p.bars.length, 2); A.equal(K.flatten(p).length, 8); A.equal(p.back.length, 8); A.equal(p.back[0].t, 0); A.equal(p.only, 'r'); A.deepEqual([0, 1, 2, 3].map(s => K.stageFor(p, s)), [0, 3, 3, 3]);
});
test('Ein kürzerer Takt mitten im Stück verschiebt nichts', async () => {
  const meta = [[0, 255, 0x58, 4, 4, 2, 24, 8], [4, 255, 0x58, 4, 2, 2, 24, 8], [6, 255, 0x58, 4, 4, 2, 24, 8]], { p } = await load(F.midi([{ name: 'RH', notes: [[72, 0, 4], [74, 4, 2], [76, 6, 4]] }, { name: 'LH', notes: [[48, 0, 4], [50, 4, 2], [52, 6, 4]] }], { meta })); full(p);
  A.deepEqual(K.starts(p), [0, 4, 6, 10]); A.deepEqual(K.flatten(p).filter(n => n.hand === 'r').map(n => n.t), [0, 4, 6]);
});
test('Achtel plus Sechzehnteltriole', async () => {
  const { p } = await load(F.midi([{ name: 'RH', notes: [[72, 0, .5], [74, .5, 1 / 6], [76, 2 / 3, 1 / 6], [77, 5 / 6, 1 / 6], [79, 1, 3]] }, { name: 'LH', notes: [[48, 0, 4]] }])); full(p);
  A.equal(show(p.bars[0].r), 'c5:8 d5:163 e5:163 f5:163 g5:hd');
});
