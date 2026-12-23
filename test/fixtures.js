// Kleine Dateien für die Import-Tests, im Test erzeugt
const zlib = require('zlib');
const vlq = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; };
// tracks: [{name, ch, prog, notes:[[midi, Start, Dauer]]}], Zeiten in Vierteln
const midi = (tracks, { ppq = 480, meta = [], format = 1 } = {}) => {
  const chunk = ev => { let t = 0; const b = []; for (const [at, ...d] of ev.sort((a, b) => a[0] - b[0] || a[1] - b[1])) { b.push(...vlq(Math.round(at * ppq) - t), ...d); t = Math.round(at * ppq); } b.push(0, 255, 47, 0); return [77, 84, 114, 107, ...[24, 16, 8, 0].map(s => b.length >> s & 255), ...b]; };
  const tr = tracks.map(({ name = '', ch = 0, prog = 0, notes }) => chunk([[0, 255, 3, name.length, ...Buffer.from(name)], [0, 0xc0 | ch, prog], ...notes.flatMap(([m, t, d]) => [[t, 0x90 | ch, m, 80], [t + d, 0x80 | ch, m, 0]])]));
  return new Uint8Array([77, 84, 104, 100, 0, 0, 0, 6, 0, format, 0, tr.length + 1, ppq >> 8, ppq & 255, ...chunk(meta), ...tr.flat()]);
};
const N = (p, d, type, o = '') => `<note>${o.includes('chord') ? '<chord/>' : ''}${p === 'r' ? '<rest/>' : `<pitch><step>${p[0]}</step>${p.includes('#') ? '<alter>1</alter>' : p.includes('b') ? '<alter>-1</alter>' : ''}<octave>${p.at(-1)}</octave></pitch>`}<duration>${d}</duration>${/tie-(\w+)/.test(o) ? o.match(/tie-(\w+)/g).map(x => `<tie type="${x.slice(4)}"/>`).join('') : ''}<voice>${/v(\d)/.exec(o)?.[1] ?? 1}</voice><type>${type}</type><staff>${/s(\d)/.exec(o)?.[1] ?? 1}</staff>${/f(\d)|tie-/.test(o) ? `<notations>${(o.match(/tie-(\w+)/g) ?? []).map(x => `<tied type="${x.slice(4)}"/>`).join('')}${/f(\d)/.test(o) ? `<technical><fingering>${/f(\d)/.exec(o)[1]}</fingering></technical>` : ''}</notations>` : ''}</note>`;
const xml = (measures, { title = 'Testlied', staves = 2, parts = 1 } = {}) => `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="4.0"><work><work-title>${title}</work-title></work><identification><creator type="composer">A &amp; B</creator></identification><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${measures.map((m, i) => `<measure number="${i + 1}">${i ? '' : `<attributes><divisions>12</divisions><key><fifths>1</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><staves>${staves}</staves></attributes><sound tempo="96"/>`}${m}</measure>`).join('')}</part></score-partwise>`;
const back = d => `<backup><duration>${d}</duration></backup>`;
const zip = files => {
  const loc = [], cen = []; let at = 0;
  for (const [name, s] of files) {
    const n = Buffer.from(name), raw = Buffer.from(s), d = zlib.deflateRawSync(raw), h = Buffer.alloc(26); h.writeUInt16LE(20, 0); h.writeUInt16LE(8, 4); h.writeUInt32LE(zlib.crc32(raw), 10); h.writeUInt32LE(d.length, 14); h.writeUInt32LE(raw.length, 18); h.writeUInt16LE(n.length, 22);
    const off = Buffer.alloc(4), l = Buffer.concat([Buffer.from('PK\x03\x04'), h, n, d]); off.writeUInt32LE(at); loc.push(l); cen.push(Buffer.concat([Buffer.from('PK\x01\x02'), Buffer.from([20, 0]), h, Buffer.alloc(10), off, n])); at += l.length;
  }
  const c = Buffer.concat(cen), e = Buffer.alloc(22); e.write('PK\x05\x06', 'latin1'); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(c.length, 12); e.writeUInt32LE(at, 16);
  return new Uint8Array(Buffer.concat([...loc, c, e]));
};
// Zwei Systeme: Triolen, Haltebogen über den Taktstrich, zweite Stimme, Fingersatz, Akkordsymbol
const demo = xml([
  `<harmony><root><root-step>G</root-step></root><kind>major</kind></harmony>${N('G4', 12, 'quarter', 'f1')}${N('A4', 4, 'eighth')}${N('B4', 4, 'eighth')}${N('C5', 4, 'eighth')}${N('D5', 24, 'half', 'tie-start')}${back(48)}${N('G2', 48, 'whole', 's2 v5')}${back(48)}${N('r', 12, 'quarter', 's2 v6')}${N('B3', 12, 'quarter', 's2 v6')}${N('D4', 24, 'half', 's2 v6')}`,
  `${N('D5', 12, 'quarter', 'tie-stop')}${N('F#4', 12, 'quarter')}${N('G4', 24, 'half')}${N('B4', 24, 'half', 'chord')}${back(48)}${N('D3', 24, 'half', 's2 v5')}${N('G2', 24, 'half', 's2 v5')}`]);
module.exports = { midi, xml, N, back, zip, demo };
