// PianApp-Abgleich: legt verschlüsselte Pakete ab und gibt sie wieder heraus. Lesen kann dieser Dienst sie nicht.
// Ein Paket liegt unter /v1/<Familie>/<Name>; die Familie ist aus dem Familien-Code abgeleitet und nicht zu erraten.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const DIR = process.env.DATEN || '/home/node/daten', PORT = +(process.env.PORT || 8787), ORIGIN = process.env.ORIGIN || 'https://philippemettler.github.io';
const MAX = 40e6, TOTAL = +(process.env.PLATZ || 5e9), ROOMS = 20;
fs.mkdirSync(DIR, { recursive: true });
const rooms = () => fs.readdirSync(DIR).filter(d => /^[0-9a-f]{32}$/.test(d));
let used = 0; for (const d of rooms()) for (const f of fs.readdirSync(path.join(DIR, d))) { const p = path.join(DIR, d, f); if (f.endsWith('.neu')) fs.unlinkSync(p); else used += fs.statSync(p).size; }
const read = p => { try { return fs.readFileSync(p); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
const tag = b => '"' + crypto.createHash('sha256').update(b).digest('hex').slice(0, 32) + '"';
const body = q => new Promise((ok, no) => { const a = []; let n = 0; q.on('data', c => { n += c.length; if (n > MAX) { no(413); q.destroy(); } else a.push(c); }); q.on('end', () => ok(Buffer.concat(a))); q.on('error', no); q.on('aborted', () => no(400)); });
const answer = async (q, r) => {
  const end = (code, data, h) => { r.writeHead(code, h); r.end(q.method === 'HEAD' ? undefined : data); };
  r.setHeader('Vary', 'Origin'); r.setHeader('Cache-Control', 'no-store'); r.setHeader('X-Content-Type-Options', 'nosniff');
  if (q.headers.origin && q.headers.origin !== ORIGIN) return end(403, 'Nur für PianApp');
  if (q.headers.origin) { r.setHeader('Access-Control-Allow-Origin', ORIGIN); r.setHeader('Access-Control-Expose-Headers', 'ETag'); }
  if (q.method === 'OPTIONS') return end(204, '', { 'Access-Control-Allow-Methods': 'GET, PUT, DELETE', 'Access-Control-Allow-Headers': 'If-Match, If-None-Match, Content-Type', 'Access-Control-Max-Age': '600' });
  if (q.method === 'GET' && q.url === '/') return end(200, 'Der PianApp-Abgleich läuft.', { 'Content-Type': 'text/plain; charset=utf-8' });
  const m = /^\/v1\/([0-9a-f]{32})(?:\/([a-z0-9-]{1,90}))?$/.exec(q.url); if (!m) return end(404, 'Unbekannt');
  const dir = path.join(DIR, m[1]), file = m[2] && path.join(dir, m[2]);
  if (!file) return q.method === 'GET' ? end(fs.existsSync(dir) ? 200 : 404, '') : end(405, '');
  if (q.method === 'GET') { const b = read(file); return b ? end(200, b, { 'Content-Type': 'application/octet-stream', ETag: tag(b) }) : end(404, ''); }
  if (q.method === 'DELETE') { const b = read(file); if (b) { fs.unlinkSync(file); used -= b.length; } return end(204, ''); }
  if (q.method !== 'PUT') return end(405, '');
  const b = await body(q);
  // Ab hier ohne Unterbruch, damit sich zwei Geräte nicht gegenseitig überschreiben
  const old = read(file), want = q.headers['if-match'];
  if (q.headers['if-none-match'] === '*' ? old : want && (!old || tag(old) !== want)) return end(412, '');
  if (!fs.existsSync(dir) && rooms().length >= ROOMS) return end(507, '');
  if (used + b.length - (old ? old.length : 0) > TOTAL) return end(507, '');
  fs.mkdirSync(dir, { recursive: true }); const f = fs.openSync(file + '.neu', 'w'); try { fs.writeFileSync(f, b); fs.fsyncSync(f); } finally { fs.closeSync(f); }
  fs.renameSync(file + '.neu', file); used += b.length - (old ? old.length : 0); end(204, '', { ETag: tag(b) });
};
const srv = http.createServer((q, r) => answer(q, r).catch(e => { if (typeof e !== 'number') console.error(e); if (!r.headersSent) { r.writeHead(typeof e === 'number' ? e : 500); r.end(); } }));
srv.listen(PORT, () => console.log('PianApp-Abgleich bereit, Port ' + PORT));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { srv.close(() => process.exit(0)); srv.closeAllConnections(); });
