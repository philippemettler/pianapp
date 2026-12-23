const fs = require('fs'), path = require('path'), test = require('node:test'), A = require('node:assert');
for (const f of ['theory', 'content', 'engine', 'roland']) (0, eval)(fs.readFileSync(path.join(__dirname, '../src', f + '.js'), 'utf8'));
const { bytes: B, grid } = globalThis.KL.roland, hex = b => b.map(x => x.toString(16).padStart(2, '0')).join(' ');

test('Befehle an das FP-30X sind richtig kodiert', () => {
  A.equal(hex(B.hello()), 'f0 41 10 00 00 00 28 12 01 00 03 06 01 75 f7');
  A.equal(hex(B.tempo(120)), 'f0 41 10 00 00 00 28 12 01 00 03 09 00 78 7b f7');
  A.equal(hex(B.tempo(200)), 'f0 41 10 00 00 00 28 12 01 00 03 09 01 48 2a f7');
  A.equal(hex(B.sw(true)), 'f0 41 10 00 00 00 28 12 01 00 03 1a 01 61 f7');
  for (const b of [B.hello(), B.tempo(500), B.sw(false), B.beat(3), B.askTempo()]) { A.equal(b.slice(8, -1).reduce((a, x) => a + x, 0) % 128, 0); A.ok(b.slice(1, -1).every(x => x < 128)); }
});
test('Tempo-Antwort wird gelesen, Fremdes ignoriert', () => {
  A.equal(B.readTempo([0xf0, 0x41, 0x10, 0, 0, 0, 0x28, 0x12, 1, 0, 1, 8, 0, 72, 46, 0xf7]), 72);
  A.equal(B.readTempo([0xf0, 0x41, 0x10, 0, 0, 0, 0x28, 0x12, 1, 0, 1, 8, 0, 72, 45, 0xf7]), null); A.equal(B.readTempo([0xf0, 0x7e, 0xf7]), null);
});
test('Status des Klavier-Metronoms wird gelesen', () => {
  const st = v => [0xf0, 0x41, 0x10, 0, 0, 0, 0x28, 0x12, 1, 0, 1, 15, v, 111 - v, 0xf7];
  A.equal(B.readStatus(st(1)), true); A.equal(B.readStatus(st(0)), false); A.equal(B.readStatus([0xf0, 0x7e, 0xf7]), null); A.equal(B.readTempo(st(1)), null);
});
test('Taktart für das Klavier', () => {
  const p = (ts, ...bars) => ({ ts, bars });
  A.deepEqual(grid(p(4, {}, {}), 0, 1), { code: 3 }); A.deepEqual(grid(p(3, { sig: '3/4' }), 0, 0), { code: 2 });
  A.deepEqual(grid(p(3, { sig: '6/8' }), 0, 0), { code: 1 }, '6/8 zählt zwei punktierte Viertel');
  A.deepEqual(grid(p(4, { ts: 1 }, {}), 0, 1), { code: 0 }, 'Auftakt: ohne Betonung'); A.deepEqual(grid(p(4, { ts: 1 }, {}), 1, 1), { code: 3 });
  A.equal(grid(p(4, {}, { ts: 3, sig: '6/8' }), 0, 1), null); A.equal(grid(p(4, { ts: .5 }, {}), 0, 1), null);
});
