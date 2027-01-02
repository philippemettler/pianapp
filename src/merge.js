// Abgleich zwischen Geräten, reine Rechnung ohne Netz und Browser (test/merge.test.js).
// Verglichen werden drei Stände: das Gerät (l), die Ablage (r) und der letzte gemeinsame Stand (b, nur Prüfsummen).
(() => {
  // Kurze Prüfsumme (cyrb53); sie muss nur Änderungen erkennen
  const sum = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const hash = x => x === undefined ? undefined : sum(JSON.stringify(x));
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;
  const hashes = m => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, hash(v)]));
  // Wer seit dem letzten Mal etwas geändert hat, gewinnt. Eine Änderung schlägt ein Löschen, bei zwei Änderungen entscheidet clash.
  const maps = (l, r, b, clash) => {
    const out = {};
    for (const k of new Set([...Object.keys(r), ...Object.keys(l)])) {
      const x = has(l, k), y = has(r, k), lh = hash(x), rh = hash(y), bh = has(b, k);
      const v = lh === rh ? y : lh === bh ? y : rh === bh ? x : x === undefined ? y : y === undefined ? x : clash(x, y, k, out, lh);
      if (v !== undefined) out[k] = v;
    }
    return out;
  };
  const one = (l, r, b) => b === undefined || hash(l) === b ? r : l;
  const later = (x, y) => (x.last || 0) > (y.last || 0) || (x.last || 0) === (y.last || 0) && (x.stage || 0) > (y.stage || 0) ? x : y;
  const add = (...logs) => { const o = {}; for (const g of logs) for (const [d, s] of Object.entries(g)) o[d] = (o[d] || 0) + s; return o; };
  const others = (log, dev) => add(...Object.entries(log).filter(([d]) => d !== dev).map(([, g]) => g));

  // Ein Profil zusammenführen. own ist eine Liste aus { o: Stück, pages: Prüfsummen der Fotos }, log in der Ablage nach Gerät getrennt
  const profile = (l, r, b, dev) => {
    const byId = xs => Object.fromEntries(xs.map(e => [e.o.id, e]));
    const L = byId(l.own), R = byId(r.own);
    const own = maps(L, R, b.own || {}, (x, y, k, out, h) => {
      // Dasselbe Stück auf zwei Geräten geändert: beide behalten. Die Nummer hängt am Inhalt, damit ein Abbruch keine zweite Kopie macht
      const id = `${k}-${h}`; if (!R[id]) out[id] = { o: { ...x.o, id, title: `${x.o.title} (Kopie)` }, pages: x.pages }; return y;
    });
    const mine = {}, seen = b.others || {};
    for (const [d, s] of Object.entries(l.log)) { const n = s - (seen[d] || 0); if (n > 0) mine[d] = n; }
    const log = { ...r.log, ...(Object.keys(mine).length && { [dev]: mine }) };
    const doc = { name: one(l.name, r.name, b.name), own: Object.values(own), prog: maps(l.prog, r.prog, b.prog || {}, later), goal: maps(l.goal, r.goal, b.goal || {}, x => x), log, minutes: one(l.minutes, r.minutes, b.minutes), readN: Math.max(l.readN, r.readN) };
    const rest = others(log, dev);
    return { doc, local: { ...doc, log: add(mine, rest) }, base: { name: hash(doc.name), minutes: hash(doc.minutes), own: hashes(own), prog: hashes(doc.prog), goal: hashes(doc.goal), others: rest } };
  };
  const blank = l => !l.name && !l.own.length && !Object.keys(l.prog).length && !Object.keys(l.log).length;

  // Alle Profile einer App. locals: [{ id, ...Profil }], doc: Stand in der Ablage oder null, base: { n, era, ids: { sid: id }, profs: { sid: Prüfsummen } }
  const all = (locals, doc, base, dev, newId) => {
    // Ablage leer oder auf einen älteren Stand zurückgesetzt: nichts löschen, sondern alles wieder zusammentragen
    // Die eigene Übezeit bleibt von der fremden getrennt, sonst zählte sie doppelt. era sagt auch den übrigen Geräten, dass neu zusammengetragen wird
    const old = doc && base && doc.era === base.era && doc.n < base.n, seen = {};
    if (!doc || !base || old || doc.era !== base.era) { for (const [sid, id] of Object.entries(base?.ids || {})) seen[id] = { others: base.profs[sid]?.others }; base = { n: 0, ids: {}, profs: {} }; }
    const era = !doc || old ? newId() : doc.era;
    const remote = doc?.profiles || [], left = new Map(locals.map(l => [l.id, l])), out = [], ids = {}, profs = {}, keep = [], drop = [];
    const put = (sid, id, m, fresh) => { out.push({ sid, ...m.doc }); ids[sid] = id; profs[sid] = m.base; keep.push({ id, fresh, ...m.local }); };
    const known = new Set(Object.values(base.ids)), todo = [];
    for (const r of remote) { const id = has(base.ids, r.sid); if (id === undefined) { todo.push(r); continue; } const l = left.get(id); if (!l) continue; /* hier gelöscht */ left.delete(id); put(r.sid, id, profile(l, r, base.profs[r.sid] || {}, dev)); }
    for (const r of todo) {
      const l = [...left.values()].find(l => !known.has(l.id) && l.name.toLowerCase() === r.name.toLowerCase());
      if (l) { left.delete(l.id); put(r.sid, l.id, profile(l, r, seen[l.id] || {}, dev)); }
      else put(r.sid, newId(), profile({ name: r.name, own: [], prog: {}, goal: {}, log: {}, minutes: r.minutes, readN: 0 }, r, {}, dev), true);
    }
    for (const l of left.values()) {
      if (keep.length && (known.has(l.id) || blank(l))) { drop.push(l.id); continue; } // anderswo gelöscht, oder das leere Profil eines neuen Geräts
      const sid = newId(); put(sid, l.id, profile(l, { name: l.name, own: [], prog: {}, goal: {}, log: {}, minutes: l.minutes, readN: 0 }, seen[l.id] || {}, dev));
    }
    const same = !!doc && !old && hash(out) === hash(doc.profiles), n = same ? doc.n : Math.max(doc?.n || 0, base.n) + 1;
    return { same, doc: { v: 1, era, n, profiles: out }, base: { n, era, ids, profs }, keep, drop };
  };
  KL.merge = { all, profile, hash };
})();
