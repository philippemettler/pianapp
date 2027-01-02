// Import von MIDI (.mid), MusicXML (.musicxml, .xml, .mxl) und PDF-Noten (über pdfshapes.js und omr.js). Keine Browser-Abhängigkeiten.
// read(bytes, name) -> Definition zum Speichern: {title,by,tempo,key,midi,bars:[[Länge,Taktart,Anzahl]],tracks:[{name,n:[[midi,Start,Dauer,Name,Stimme,Finger]]}],roles,chords,from,to,fold}
// imported(Definition) -> Stück. Gespeicherte Zeiten: 480 pro Viertel. Notensatz: 24 pro Viertel (Sechzehntel 6, Triolenachtel 8).
(() => {
  const { LETTERS } = KL, Q = 480, MAX = 20000;
  const fail = m => { throw Object.assign(new Error(m), { user: true }); };
  const TOO_BIG = 'Diese Datei ist zu gross. Exportiere den Song kürzer oder mit weniger Stimmen.', BROKEN = 'Diese Datei ist beschädigt oder unvollständig.';
  const KEYS = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
  const FIFTHS = { f: -1, c: 0, g: 1, d: 2, a: 3, e: 4, b: 5 };
  const text = u8 => { try { return new TextDecoder('utf-8', { fatal: true }).decode(u8); } catch { return new TextDecoder('windows-1252').decode(u8); } };

  // ---------- MIDI ----------
  const readMidi = u8 => {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), tag = p => String.fromCharCode(...u8.subarray(p, p + 4));
    if (tag(0) === 'RIFF') { let p = 12; while (tag(p) !== 'data') { p += 8 + dv.getUint32(p + 4, true); p += p % 2; } return readMidi(u8.subarray(p + 8)); }
    const div = dv.getUint16(12), T = x => Math.round(x * Q / div);
    if (div & 0x8000 || !div) fail('Diese MIDI-Datei zählt in Filmbildern statt in Schlägen. Daraus lassen sich keine Noten setzen.');
    const tempi = [], sigs = [], keys = [], parts = new Map(), names = []; let p = 8 + dv.getUint32(4), tr = 0, count = 0, last = 0;
    while (p + 8 <= u8.length) {
      const id = tag(p), end = Math.min(u8.length, p + 8 + dv.getUint32(p + 4)); p += 8;
      if (id !== 'MTrk') { p = end; continue; }
      let t = 0, st = 0; const open = new Map(), prog = {};
      const num = () => { let v = 0, b; do { b = u8[p++]; v = v * 128 + (b & 127); } while (b & 128 && p < end); return v; };
      const close = (k, t) => { const n = open.get(k)?.shift(); if (n) n[2] = Math.max(1, T(t) - n[1]); };
      while (p < end) {
        t += num(); if (p >= end) break;
        if (u8[p] & 128) st = u8[p++]; else if (!st) fail(BROKEN);
        const type = st >> 4, ch = st & 15;
        if (st === 0xff) {
          const m = u8[p++], len = num(), d = u8.subarray(p, p + len); p += len; st = 0;
          if (m === 0x2f) break;
          if (m === 3) names[tr] ??= text(d).replace(/\0/g, '').trim();
          else if (m === 0x51 && len >= 3) tempi.push([T(t), 6e7 / (d[0] << 16 | d[1] << 8 | d[2])]);
          else if (m === 0x58 && len >= 2 && d[0]) sigs.push([T(t), d[0], 2 ** d[1]]);
          else if (m === 0x59 && len >= 1) keys.push(d[0] << 24 >> 24);
        } else if (st >= 0xf0) { p += num(); st = 0; }
        else {
          const a = u8[p++], b = type === 12 || type === 13 ? 0 : u8[p++], k = ch * 128 + a;
          if (type === 12) prog[ch] ??= a;
          else if (type === 9 && b && ch !== 9) {
            if (++count > MAX) fail(TOO_BIG);
            const id = tr * 16 + ch; if (!parts.has(id)) parts.set(id, { tr, ch, prog, n: [] });
            const n = [a, T(t), 1]; parts.get(id).n.push(n); if (!open.has(k)) open.set(k, []); open.get(k).push(n);
          } else if (type === 8 || type === 9) close(k, t);
        }
        last = Math.max(last, T(t));
      }
      for (const [k, l] of open) while (l.length) close(k, t);
      p = end; tr++;
    }
    const L = [...parts.values()]; if (!L.length) fail('In dieser MIDI-Datei sind keine Töne.');
    const end = Math.max(...L.flatMap(x => x.n.map(n => n[1] + 1)));
    // Takte aus den Taktangaben
    sigs.sort((a, b) => a[0] - b[0]); const bars = []; let t = 0, si = 0, sig = [0, 4, 4];
    while (t < end) { while (si < sigs.length && sigs[si][0] <= t + 10) sig = sigs[si++]; const len = sig[1] * 4 / sig[2] * Q; if (len < Q / 4 || bars.length > 2000) fail(BROKEN); bars.push([len, sig[1] + '/' + sig[2]]); t += len; }
    // Das Tempo, das am längsten gilt
    tempi.sort((a, b) => a[0] - b[0]); const span = new Map(); tempi.forEach(([a, v], i) => { const e = Math.min(end, tempi[i + 1]?.[0] ?? end); if (e > a) span.set(v, (span.get(v) || 0) + e - a); });
    const tempo = [...span].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 120;
    const tracks = L.map((x, i) => ({ name: (names[x.tr] || `Spur ${i + 1}`) + (L.filter(y => y.tr === x.tr).length > 1 ? `, Kanal ${x.ch + 1}` : ''), piano: (x.prog[x.ch] ?? 0) < 8, n: x.n.sort((a, b) => a[1] - b[1]) }));
    return { midi: true, title: tr > 1 && !L.some(x => x.tr === 0) ? names[0] : '', by: '', tempo, key: keys.find(k => k && Math.abs(k) <= 7) ?? guess(tracks), bars, tracks, chords: [] };
  };
  const guess = tracks => { // Tonart mit den wenigsten fremden Tönen
    const w = Array(12).fill(0); for (const t of tracks) for (const n of t.n) w[n[0] % 12] += Math.min(n[2], 2 * Q);
    let best = [1e99, 0]; for (let f = -5; f <= 6; f++) { let out = Math.abs(f) * 1e-3; for (let pc = 0; pc < 12; pc++) if (!Array.from({ length: 7 }, (_, i) => ((f - 1 + i) * 7 % 12 + 12) % 12).includes(pc)) out += w[pc]; if (out < best[0]) best = [out, f]; }
    return best[1];
  };

  // ---------- MusicXML ----------
  const ENT = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
  const unesc = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => { if (e[0] !== '#') return ENT[e] ?? m; const c = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1); return c > 0 && c <= 0x10ffff ? String.fromCodePoint(c) : ''; });
  const parseXml = s => {
    const root = { t: '', a: {}, c: [], x: '' }, stack = [root], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<!DOCTYPE[^>[]*(?:\[[\s\S]*?\])?[^>]*>|<\/([^\s>]+)\s*>|<([^\s/>]+)((?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
    let m, pos = 0;
    while ((m = re.exec(s))) {
      if (m.index !== pos) fail(BROKEN); pos = re.lastIndex; const top = stack.at(-1);
      if (m[1] !== undefined) top.x += m[1]; else if (m[6]) top.x += unesc(m[6]);
      else if (m[2]) { if (stack.length < 2 || top.t !== m[2]) fail(BROKEN); stack.pop(); }
      else if (m[3]) { const n = { t: m[3], a: {}, c: [], x: '' }; for (const [, k, v, w] of m[4].matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) n.a[k] = unesc(v ?? w); top.c.push(n); if (!m[5]) stack.push(n); }
    }
    if (pos !== s.length || stack.length !== 1) fail(BROKEN);
    return root;
  };
  const kid = (n, ...path) => path.reduce((x, t) => x?.c.find(c => c.t === t), n), kids = (n, t) => n?.c.filter(c => c.t === t) ?? [], val = (n, ...p) => kid(n, ...p)?.x.trim() ?? '';
  const deep = (n, t) => n.c.flatMap(c => c.t === t ? [c] : deep(c, t));
  const KIND = { major: '', minor: 'm', dominant: '7', 'major-seventh': 'maj7', 'minor-seventh': 'm7', diminished: 'dim', augmented: 'aug', 'half-diminished': 'm7b5', 'diminished-seventh': 'dim7', 'augmented-seventh': 'aug7', 'suspended-fourth': 'sus4', 'suspended-second': 'sus2', 'major-sixth': '6', 'minor-sixth': 'm6', 'dominant-ninth': '9', 'major-ninth': 'maj9', 'minor-ninth': 'm9', 'dominant-11th': '11', 'dominant-13th': '13', 'major-minor': 'm(maj7)', power: '5' };
  const acc = a => a > 0 ? '#'.repeat(a) : 'b'.repeat(-a);

  // Reihenfolge der Takte mit Wiederholungen, Klammern, D.C., D.S., Fine und Coda
  const playOrder = ms => {
    const out = [], segno = ms.findIndex(m => m.segno), coda = ms.findIndex(m => m.coda), group = i => { let a = i, b = i; while (ms[a - 1]?.end) a--; while (ms[b + 1]?.end) b++; return ms.slice(a, b + 1).flatMap(m => m.end); };
    let i = 0, start = 0, pass = 1, jumped = false, inEnd = false;
    while (i < ms.length) {
      if (out.length > 2000) fail(TOO_BIG);
      const m = ms[i];
      if (inEnd && !m.end) { start = i; pass = 1; } inEnd = !!m.end;
      if (m.fwd && i !== start) { start = i; pass = 1; }
      if (m.end && (jumped ? !m.end.includes(Math.max(...group(i))) : !m.end.includes(pass))) { i++; continue; }
      out.push(i);
      if (jumped && m.fine) break;
      if (jumped && m.tocoda && coda > i) { i = coda; continue; }
      if (m.back && !jumped) { if (m.end ? group(i).includes(pass + 1) : pass < m.back) { pass++; i = start; inEnd = false; continue; } start = i + 1; pass = 1; }
      if (!jumped && (m.dacapo || (m.dalsegno && segno >= 0))) { jumped = true; i = m.dacapo ? 0 : segno; inEnd = false; continue; }
      i++;
    }
    return out;
  };

  const readXml = (s, photo, plain) => {
    const root = photo ? join(s.map(parseXml)) : parseXml(s), score = kid(root, 'score-partwise');
    if (!score) fail(kid(root, 'score-timewise') ? 'Diese MusicXML-Datei ist taktweise statt stimmenweise aufgebaut. Exportiere sie als „partwise“.' : 'Das ist keine MusicXML-Datei.');
    const names = Object.fromEntries(kids(kid(score, 'part-list'), 'score-part').map(p => [p.a.id, val(p, 'part-name')])), parts = kids(score, 'part');
    const N = Math.max(0, ...parts.map(p => kids(p, 'measure').length)), ms = Array.from({ length: N }, () => ({ len: 0, tracks: {}, chords: [] })), labels = new Map(), clefs = {}; let tempo = 0, key = null, count = 0;
    parts.forEach((part, pi) => {
      let div = 1, sig = '4/4', shift = 0, staves = 1, ending = null;
      kids(part, 'measure').forEach((me, i) => {
        const M = ms[i]; let pos = 0, at = 0, max = 0; const T = x => Math.round(x * Q / div);
        const sound = a => { if (+a.tempo > 0) tempo ||= +a.tempo; for (const k of ['segno', 'coda', 'tocoda', 'fine', 'dacapo', 'dalsegno']) if (a[k] !== undefined && a[k] !== 'no') M[k] = true; };
        for (const e of me.c) {
          if (e.t === 'attributes') {
            div = +val(e, 'divisions') || div; staves = +val(e, 'staves') || staves;
            const f = val(e, 'key', 'fifths'); if (f !== '' && key === null) key = Math.max(-7, Math.min(7, +f || 0));
            for (const c of kids(e, 'clef')) clefs[pi * 10 + (+c.a.number || 1)] ??= val(c, 'sign').toLowerCase();
            const tm = kid(e, 'time'), beats = val(tm, 'beats').split('+').reduce((a, x) => a + +x, 0), bt = +val(tm, 'beat-type'); if (beats > 0 && bt > 0) sig = beats + '/' + bt;
            const tp = kid(e, 'transpose'); if (tp) shift = (+val(tp, 'chromatic') || 0) + 12 * (+val(tp, 'octave-change') || 0);
          } else if (e.t === 'backup') pos -= T(+val(e, 'duration') || 0);
          else if (e.t === 'forward') { pos += T(+val(e, 'duration') || 0); max = Math.max(max, pos); }
          else if (e.t === 'note') {
            if (kid(e, 'grace') || kid(e, 'cue')) continue;
            const d = T(+val(e, 'duration') || 0); if (!kid(e, 'chord')) { at = pos; pos += d; max = Math.max(max, pos); }
            const p = kid(e, 'pitch'); if (!p || !d) continue;
            if (++count > MAX) fail(TOO_BIG);
            const l = val(p, 'step').toLowerCase(), al = Math.round(+val(p, 'alter') || 0), oct = +val(p, 'octave'), i7 = LETTERS.indexOf(l); if (i7 < 0 || !Number.isFinite(oct)) fail(BROKEN);
            const midi = [0, 2, 4, 5, 7, 9, 11][i7] + al + (oct + 1) * 12 + shift, staff = Math.max(1, Math.min(staves, +val(e, 'staff') || 1)), id = pi * 10 + staff;
            if (!labels.has(id)) labels.set(id, { pi, staff, clef: clefs[id], name: names[part.a.id] || `Stimme ${pi + 1}` });
            const ties = (photo ? ['tie', 'tied', 'slur'].flatMap(t => deep(e, t)) : kids(e, 'tie')).map(x => x.a.type), // Der Fotoleser verwechselt Halte- und Bindebogen; assemble verbindet nur gleiche Töne ohne Lücke
              fin = +(deep(e, 'fingering')[0]?.x.trim()) || 0;
            (M.tracks[id] ||= []).push({ n: [midi, at, d, shift || Math.abs(al) > 2 ? 0 : l + acc(al) + oct, +val(e, 'voice') || 1, fin >= 1 && fin <= 5 ? fin : 0], stop: ties.includes('stop'), start: ties.includes('start') });
          } else if (e.t === 'harmony' && !M.chords.some(c => c[0] === pos && c[2] !== pi)) {
            const r = kid(e, 'root'), k = kid(e, 'kind'), b = kid(e, 'bass'); if (!r || k?.x.trim() === 'none') continue;
            const sf = KIND[k?.x.trim()] ?? k?.a.text ?? ''; M.chords.push([Math.max(0, pos + T(+val(e, 'offset') || 0)), (val(r, 'root-step') + acc(+val(r, 'root-alter') || 0) + sf + (b ? '/' + val(b, 'bass-step') + acc(+val(b, 'bass-alter') || 0) : '')).slice(0, 14), pi]);
          } else if (e.t === 'sound') sound(e.a);
          else if (e.t === 'direction') {
            kids(e, 'sound').forEach(x => sound(x.a));
            const mt = deep(e, 'metronome')[0], u = { whole: 4, half: 2, quarter: 1, eighth: .5 }[val(mt, 'beat-unit')], pm = parseFloat(val(mt, 'per-minute')); if (u && pm) tempo ||= pm * u * (kid(mt, 'beat-unit-dot') ? 1.5 : 1);
          } else if (e.t === 'barline') {
            const r = kid(e, 'repeat')?.a, en = kid(e, 'ending')?.a;
            if (r?.direction === 'forward') M.fwd = true; if (r?.direction === 'backward') M.back = Math.max(2, Math.min(8, +r.times || 2));
            if (en?.type === 'start') ending = (en.number.match(/\d+/g) || ['1']).map(Number);
            if (ending) M.end = ending; if (en && en.type !== 'start') ending = null;
          }
        }
        if (ending) M.end = ending;
        if (!pi) { M.sig = sig; M.implicit = me.a.implicit === 'yes'; } M.max = Math.max(M.max || 0, max);
      });
    });
    const by = kids(kid(score, 'identification'), 'creator');
    if (photo) ms.forEach((m, i) => { const [a, b] = (m.sig || '4/4').split('/').map(Number), full = a * 4 / b * Q; if (m.max !== full && !(i === 0 && m.max < full) && !(i === N - 1 && m.max < full) || parts.some(p => kids(p, 'measure')[i]?.bad)) m.doubt = true; });
    return assemble({ ms, labels, title: val(score, 'work', 'work-title') || val(score, 'movement-title'), by: (by.find(c => c.a.type === 'composer') ?? by[0])?.x.trim() ?? '', tempo, key, plain });
  };

  // Der Fotoleser nennt Noten Spalte für Spalte von links nach rechts mit richtigen Werten, verschiebt aber die Zeiten, wenn die Hände verschieden lange Noten haben.
  // Aus diesen Zeiten rechnet er auch die Zahl der Schläge pro Takt aus. Deshalb zählen hier nur Spalte, System, Dauer und der Nenner der Taktart;
  // die Zeiten bestimmt dasselbe Verfahren wie beim PDF, und als Taktlänge gilt die, bei der die meisten Takte aufgehen.
  const retime = ms => {
    const el = (t, x) => ({ t, a: {}, c: [], x: String(x) }), node = (t, ...c) => ({ t, a: {}, c, x: '' }), parts = []; let div = 1;
    ms.forEach((m, mi) => {
      const evs = [], keep = []; let pos = 0, col = 0, at = null, e = null;
      for (const c of m.c) {
        if (c.t === 'attributes') { div = +val(c, 'divisions') || div; const time = kid(c, 'time'), bt = +val(time, 'beat-type'); if (bt > 0) parts.push({ time, bt, T: (+val(time, 'beats') || 4) * 4 / bt * Q, l: [] }); keep.push({ ...c, c: c.c.filter(x => x.t !== 'divisions') }); }
        else if (c.t === 'backup') pos -= +val(c, 'duration') || 0; else if (c.t === 'forward') pos += +val(c, 'duration') || 0;
        else if (c.t !== 'note') keep.push(c); else if (kid(c, 'grace') || kid(c, 'cue')) continue;
        else {
          const d = +val(c, 'duration') || 0; if (kid(c, 'chord') && e) { e.n.push(c); continue; }
          if (at === null || Math.abs(pos - at) > 1e-6) { col++; at = pos; } evs.push(e = { x: col * 10, st: +val(c, 'staff') || 1, d: Math.round(d * Q / div), rest: !!kid(c, 'rest'), n: [c] }); pos += d;
        }
      }
      if (!parts.length) parts.push({ T: 4 * Q, l: [] }); if (evs.length) parts.at(-1).l.push({ m, evs, keep, loose: mi === 0 || mi === ms.length - 1 });
    });
    // Pro System: Fehlt genau ein Achtel und steht nach einer Viertel ein einzelnes Achtel, war die Viertel punktiert. Fehlt sonst etwas, ist der Takt unsicher
    const dots = (x, T) => {
      let short = false; for (const st of new Set(x.evs.map(v => v.st))) {
        const l = x.evs.filter(v => v.st === st), sum = () => l.reduce((a, v) => a + v.d, 0), i = l.findIndex((v, i) => v.d === Q / 2 && !v.rest && l[i - 1]?.d === Q && !l[i - 1].rest);
        if (sum() === T - Q / 2 && i > 0 && l.filter(v => v.d === Q / 2).length === 1) l[i - 1].d = Q * 1.5; if (!x.loose && sum() < T) short = true;
      }
      return short;
    };
    const solve = (x, T) => { x.evs.forEach(v => { if (v.rest) v.d = Math.min(v.d0 ??= v.d, T); }); return KL.omr.solve(x.evs, T, x.loose); };
    for (const p of parts) {
      const cand = new Map([[p.T, 1]]); for (const x of p.l) { const L = solve(x, p.T).len; if (L >= Q) cand.set(L, (cand.get(L) || 0) + 1); }
      let best = null; for (const [T] of [...cand].filter(([T]) => !p.bt || T * p.bt / 4 / Q % 1 === 0).sort((a, b) => b[1] - a[1]).slice(0, 4)) { const r = p.l.map(x => solve(x, T)), cost = r.reduce((a, y) => a + Math.min(3, y.cost), 0); if (!best || cost < best.cost - 1e-6) best = { T, cost }; }
      if (!best) continue; if (p.time) kid(p.time, 'beats').x = String(best.T * p.bt / 4 / Q);
      for (const x of p.l) {
        const short = dots(x, best.T);
        const r = solve(x, best.T), { m } = x; let now = 0; m.bad = r.cost > 1.2 || short; m.c = [node('attributes', el('divisions', Q)), ...x.keep];
        for (const v of x.evs) { const t = r.time.get(v); if (t !== now) m.c.push(node(t > now ? 'forward' : 'backup', el('duration', Math.abs(t - now)))); v.n.forEach(n => { n.c = n.c.map(c => c.t === 'duration' ? el('duration', v.d) : c); m.c.push(n); }); now = t + v.d; }
      }
    }
  };

  // Seiten vom Fotoleser aneinanderhängen. Er nennt die Zahl der Systeme nicht, und hat eine Seite weniger Stimmen, zählt von unten.
  const join = roots => {
    const all = roots.map(r => kids(kid(r, 'score-partwise'), 'part')), base = all.reduce((a, p) => Math.max(a, p.length), 0), first = all.findIndex(p => p.length === base), out = all[first];
    const pages = all.map(p => ({ off: base - p.length, n: Math.max(0, ...p.map(x => kids(x, 'measure').length)), p })), rows = out.map((_, i) => pages.flatMap(({ off, n, p }) => { const m = p[i - off] ? kids(p[i - off], 'measure') : []; return [...m, ...Array.from({ length: n - m.length }, () => ({ t: 'measure', a: {}, c: [], x: '' }))]; }));
    out.forEach((p, i) => {
      retime(rows[i]); const staves = Math.max(1, ...rows[i].flatMap(m => kids(m, 'note')).map(n => +val(n, 'staff') || 1)); p.c = rows[i];
      if (rows[i][0]) rows[i][0].c.unshift({ t: 'attributes', a: {}, x: '', c: [{ t: 'staves', a: {}, c: [], x: String(staves) }] });
    });
    return roots[first];
  };

  // Takte in Spielreihenfolge zu Spuren zusammensetzen
  const assemble = ({ ms, labels, title, by, tempo, key, plain }) => {
    const N = ms.length;
    ms.forEach((m, i) => {
      const [a, b] = (m.sig ||= '4/4').split('/').map(Number), full = a * 4 / b * Q; m.len = full;
      if (!m.max || m.max === full) return;
      if (i === 0 && m.max < full) { const d = full - m.max; for (const l of Object.values(m.tracks)) l.forEach(x => { x.n[1] += d; }); m.chords.forEach(c => { c[0] += d; }); } // Auftakt: vorne mit Pause füllen
      else if (m.max > full || (m.implicit && i < N - 1)) m.len = Math.max(Q / 4, Math.round(m.max / (Q / 4)) * Q / 4);
    });
    const tracks = new Map([...labels].sort((a, b) => a[0] - b[0]).map(([id, l]) => [id, { name: l.name + ([...labels.values()].some(x => x.pi === l.pi && x.staff !== l.staff) ? `, ${['oberes', 'unteres'][l.staff - 1] ?? l.staff + '.'} System` : ''), part: l.pi, ...(plain && { clef: l.clef === 'f' ? 'f' : 'g' }), n: [] }]));
    if (!tracks.size) fail('In dieser Datei sind keine Noten.');
    const bars = [], chords = [], doubt = [], open = new Map(); let t = 0, total = 0;
    for (const i of plain ? ms.keys() : playOrder(ms)) {
      const m = ms[i];
      for (const [id, l] of Object.entries(m.tracks)) for (const x of l) {
        const k = id + ':' + x.n[0], prev = open.get(k), on = t + x.n[1];
        if (x.stop && prev && Math.abs(prev[1] + prev[2] - on) < 3) { prev[2] += x.n[2]; if (!x.start) open.delete(k); continue; }
        if (++total > MAX) fail(TOO_BIG);
        const n = [...x.n]; n[1] = on; tracks.get(+id).n.push(n); if (x.start) open.set(k, n); else open.delete(k);
      }
      m.chords.forEach(c => chords.push([t + c[0], c[1]])); bars.push([m.len, m.sig]); if (m.doubt) doubt.push(bars.length); t += m.len;
    }
    for (const x of tracks.values()) x.n.sort((a, b) => a[1] - b[1]);
    return { midi: false, title, by, tempo: tempo || 90, key: key ?? 0, bars, tracks: [...tracks.values()].filter(x => x.n.length), chords, ...(doubt.length && { doubt }) };
  };

  // ---------- PDF: Noten aus der Zeichnung lesen ----------
  const readPdf = async (u8, onpage) => {
    let lib; try { lib = await KL.pdfjs(); } catch { fail('Dieser Browser kann keine PDF-Noten lesen. Aktualisiere ihn oder nimm eine MusicXML-Datei.'); }
    const scanned = m => { throw Object.assign(new Error(m), { user: true, scan: true }); };
    const pages = await KL.pdfPages(lib, u8.slice(), onpage), scan = pages.some(p => p.images) && pages.every(p => p.lines.length + p.shapes.length < 200), r = scan ? null : KL.omr.score(pages);
    if (scan) scanned('Dieses PDF ist ein Scan oder Foto. Lesen kann die App nur PDFs, die direkt aus einem Notenprogramm stammen.');
    if (!r || !r.ms.some(m => Object.keys(m.tracks).length)) scanned('In diesem PDF habe ich keine Klaviernoten gefunden.');
    return { ...assemble(r), pdf: true };
  };

  // .mxl ist ein Zip-Archiv
  const unzip = async u8 => {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength); let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) fail(BROKEN);
    const files = new Map(); let p = dv.getUint32(e + 16, true);
    for (let i = dv.getUint16(e + 10, true); i > 0; i--) { const nl = dv.getUint16(p + 28, true); files.set(text(u8.subarray(p + 46, p + 46 + nl)), { how: dv.getUint16(p + 10, true), size: dv.getUint32(p + 20, true), at: dv.getUint32(p + 42, true) }); p += 46 + nl + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true); }
    return { names: [...files.keys()], get: async name => {
      const f = files.get(name); if (!f) fail(BROKEN); const a = f.at + 30 + dv.getUint16(f.at + 26, true) + dv.getUint16(f.at + 28, true), raw = u8.subarray(a, a + f.size);
      if (!f.how) return raw; if (f.how !== 8) fail(BROKEN);
      const out = [], r = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(); let n = 0;
      for (;;) { const { done, value } = await r.read(); if (done) break; if ((n += value.length) > 6e7) { r.cancel(); fail(TOO_BIG); } out.push(value); }
      return new Uint8Array(await new Blob(out).arrayBuffer());
    } };
  };
  const xmlText = u8 => u8[0] === 0xfe && u8[1] === 0xff ? new TextDecoder('utf-16be').decode(u8) : u8[0] === 0xff && u8[1] === 0xfe ? new TextDecoder('utf-16le').decode(u8) : text(u8).replace(/^\ufeff/, '');

  // ---------- Wer spielt was: r, l, s (auf beide Hände aufteilen), b (App spielt mit), '' (weglassen) ----------
  const mean = t => t.n.reduce((a, n) => a + n[0], 0) / t.n.length;
  const guessRoles = d => {
    const T = d.tracks, roles = T.map(() => 'b'), pair = (a, b) => { const up = mean(T[a]) >= mean(T[b]); roles[a] = up ? 'r' : 'l'; roles[b] = up ? 'l' : 'r'; };
    const idx = T.map((_, i) => i), named = re => idx.find(i => re.test(T[i].name)), r = named(/\b(right|rechts|rechte|rh|r\.h)\b/i), l = named(/\b(left|links|linke|lh|l\.h)\b/i);
    if (r !== undefined && l !== undefined && r !== l) { roles[r] = 'r'; roles[l] = 'l'; return roles; }
    if (!d.midi) { const two = idx.find(i => T[i + 1]?.part === T[i].part); if (two !== undefined) { roles[two] = 'r'; roles[two + 1] = 'l'; return roles; } }
    const wide = i => Math.min(...T[i].n.map(n => n[0])) < 55 && Math.max(...T[i].n.map(n => n[0])) > 64;
    if (T.length === 1) { roles[0] = d.midi || wide(0) ? 's' : 'r'; return roles; }
    if (T.length === 2) { pair(0, 1); return roles; }
    const c = (x => x.length ? x : idx.filter(i => T[i].piano))(idx.filter(i => /piano|klavier|keys|keyboard/i.test(T[i].name)));
    if (c.length === 2) pair(c[0], c[1]); else roles[(c.length ? c : idx).reduce((a, b) => T[b].n.length > T[a].n.length ? b : a)] = 's';
    return roles;
  };

  const barList = d => { const out = []; let t = 0; for (const [len, sig, c = 1] of d.bars) for (let i = 0; i < c; i++) { out.push({ t, len, sig }); t += len; } return out; };
  // rows: Takte je System und Seite, für das Durchgehen Takt für Takt. Dort zählen die Takte, wie sie auf dem Blatt stehen, ohne Wiederholungen
  const rowsOf = x => { const p = kids(kid(parseXml(x), 'score-partwise'), 'part').map(p => kids(p, 'measure')).sort((a, b) => b.length - a.length)[0] || [], out = []; for (const m of p) { if (!out.length || kids(m, 'print').some(c => c.a['new-system'] === 'yes')) out.push(0); out[out.length - 1]++; } return out; };
  const readPhotos = (xmls, plain) => { try { const d = finish(readXml(xmls, true, plain)); return plain ? { ...d, rows: xmls.map(rowsOf) } : d; } catch (e) { if (e.user) throw e; fail('Auf dem Foto habe ich keine Klaviernoten gefunden.'); } };
  const read = async (u8, file = '', onpage) => {
    if (u8.length > 2e7) fail(TOO_BIG);
    let d; const head = String.fromCharCode(...u8.subarray(0, 4)), pdf = text(u8.subarray(0, 1024)).includes('%PDF-');
    try {
      if (head === 'MThd' || head === 'RIFF') d = readMidi(u8);
      else if (head.startsWith('PK')) {
        const z = await unzip(u8); if (z.names.some(n => n.endsWith('.mscx'))) fail('Das ist eine MuseScore-Datei. Öffne sie in MuseScore und exportiere sie als MusicXML.');
        const c = z.names.includes('META-INF/container.xml') ? deep(parseXml(xmlText(await z.get('META-INF/container.xml'))), 'rootfile')[0]?.a['full-path'] : null, name = z.names.includes(c) ? c : z.names.find(n => /\.(xml|musicxml)$/i.test(n) && !n.startsWith('META-INF'));
        if (!name) fail('In diesem Archiv sind keine Noten.'); d = readXml(xmlText(await z.get(name)));
      } else if (pdf) d = await readPdf(u8, onpage);
      else { const s = xmlText(u8); if (!s.trimStart().startsWith('<')) fail('Diese Datei kenne ich nicht. Es gehen MIDI (.mid) und MusicXML (.musicxml, .xml, .mxl) und PDF-Noten.'); d = readXml(s.trim()); }
    } catch (e) { if (e.user) throw e; fail(BROKEN); }
    return finish(d, file);
  };
  const finish = (d, file = '') => {
    d.title = (d.title || file.replace(/\.[^.]+$/, '').replace(/_+/g, ' ')).trim().slice(0, 80) || 'Mein Song'; d.by = d.by.slice(0, 80);
    d.tempo = Math.round(Math.min(240, Math.max(30, d.tempo))); d.roles = guessRoles(d);
    for (const t of d.tracks) { t.name = t.name.slice(0, 60); delete t.piano; delete t.part; t.n = t.n.map(n => { n = [...n]; while (n.length > 3 && !n.at(-1)) n.pop(); return n; }); }
    // Leere Takte am Anfang und Ende auslassen
    const B = barList(d), on = d.tracks.flatMap((t, i) => 'rls'.includes(d.roles[i]) ? t.n.map(n => n[1]) : []), first = Math.min(...on), end = Math.max(...on);
    d.from = Math.max(0, B.findIndex(b => first + 20 < b.t + b.len)); d.to = B.findLastIndex(b => b.t <= end + 20);
    d.bars = d.bars.reduce((a, [len, sig]) => { const p = a.at(-1); if (p && p[0] === len && p[1] === sig) p[2]++; else a.push([len, sig, 1]); return a; }, []);
    return d;
  };

  // ---------- Eine Spur auf zwei Hände verteilen ----------
  const split = notes => {
    const by = []; for (const n of [...notes].sort((a, b) => a.on - b.on || a.m - b.m)) { const g = by.at(-1); if (g && n.on - g[0].on < 1.5) g.push(n); else by.push([n]); }
    let L = 48, R = 69; const held = { l: [], r: [] };
    for (const g of by) {
      g.sort((a, b) => a.m - b.m); const t = g[0].on; for (const h of ['l', 'r']) held[h] = held[h].filter(n => n.off > t + 3);
      let best = null;
      for (let k = 0; k <= g.length; k++) {
        const l = g.slice(0, k).map(n => n.m), r = g.slice(k).map(n => n.m), mid = a => (a[0] + a.at(-1)) / 2; let c = 0;
        for (const [a, p, h] of [[l, L, 'l'], [r, R, 'r']]) if (a.length) { const all = [...a, ...held[h].map(n => n.m)]; c += Math.abs(mid(a) - p) * .5 + Math.max(0, Math.max(...all) - Math.min(...all) - 12) * 3 + Math.max(0, a.length - 5) * 20; }
        c += l.reduce((s, m) => s + Math.max(0, m - 62), 0) + r.reduce((s, m) => s + Math.max(0, 57 - m), 0);
        if (l.length && held.r.some(n => n.m <= l.at(-1))) c += 15; if (r.length && held.l.some(n => n.m >= r[0])) c += 15;
        if (!best || c < best.c) best = { c, k, l: l.length ? mid(l) : L, r: r.length ? mid(r) : R };
      }
      L = best.l; R = best.r; g.forEach((n, i) => { n.h = i < best.k ? 'l' : 'r'; held[n.h].push(n); });
    }
  };

  // ---------- Notensatz ----------
  const compound = sig => { const [a, b] = sig.split('/').map(Number); return b === 8 && a % 3 === 0 && a > 3; };
  const barOf = (B, t) => { let a = 0, b = B.length - 1; while (a < b) { const m = a + b + 1 >> 1; if (B[m].t <= t + 1e-6) a = m; else b = m - 1; } return a; };
  // Auf ein Raster ziehen: pro Schlag Sechzehntel, Triolen oder feiner, je nachdem was am besten passt
  const quantize = (notes, B, midi) => {
    const pts = new Map(), grid = new Map(), where = t => { const i = barOf(B, t), k = Math.max(0, Math.floor((t - B[i].t) / 24 + 1e-6)); return [i, k, B[i].t + k * 24, i * 1000 + k]; };
    const put = t => { const [i, k, s, id] = where(t); if (!pts.has(id)) pts.set(id, { p: [], full: !compound(B[i].sig) && (k + 1) * 24 <= B[i].len }); pts.get(id).p.push(t - s); };
    for (const n of notes) { put(n.on); if (!midi) put(n.off); }
    for (const [id, { p, full }] of pts) grid.set(id, [[6, 0], [8, .3], [4, .8], [3, .9]].filter(([g]) => full || g % 3 === 0).map(([g, pen]) => [p.reduce((a, x) => a + Math.abs(x - Math.round(x / g) * g), 0) / p.length + pen * (midi ? 1 : .05), g]).sort((a, b) => a[0] - b[0])[0][1]);
    const snap = t => { const [i, , s, id] = where(t), g = grid.get(id) ?? 6; return Math.min(B[i].t + B[i].len, s + Math.round((t - s) / g) * g); };
    for (const n of notes) { const len = n.off - n.on; n.on = snap(n.on); n.off = snap(midi ? n.on + len : n.off); if (n.off <= n.on) { const g = grid.get(where(n.on)[3]) ?? 6; n.off = n.on + g; } }
    if (!midi) return;
    // Gespielte Längen glätten: kleine Lücken und Überlappungen sind Anschlag, kein Notentext
    const ons = [...new Set(notes.map(n => n.on))].sort((a, b) => a - b), next = new Map(ons.map((t, i) => [t, ons[i + 1]])), groups = notes.reduce((m, n) => m.set(n.on, [...(m.get(n.on) || []), n]), new Map());
    for (const [on, g] of groups) {
      const top = Math.max(...g.map(n => n.off)), nx = next.get(on);
      for (const n of g) {
        if (top - n.off <= 12) n.off = top;
        if (nx === undefined) { const [i] = where(on); if (B[i].t + B[i].len - n.off <= 24) n.off = Math.max(n.off, B[i].t + B[i].len); continue; }
        const gap = nx - on, len = n.off - on;
        if (len > gap ? len - gap <= Math.max(6, .3 * len) : (gap <= 48 && len >= .45 * gap) || gap - len <= 6) n.off = nx;
      }
    }
  };
  const W = { 96: 'w', 72: 'hd', 48: 'h', 36: 'qd', 24: 'q', 18: '8d', 12: '8', 6: '16', 3: '32' }, W3 = { 32: 'h', 16: 'q', 12: '8d', 8: '8', 4: '16' };
  const pieceLen = (a, b, bar, rest) => { // längster lesbarer Notenwert ab a
    const left = b - a, fit = l => l.find(v => v <= left) ?? 3;
    if (compound(bar.sig)) { const r = a % 36; if (!r) return fit([72, 36, 24, 12, 6, 3]); const c = Math.min(left, 36 - r); return (r % 12 === 0 ? [24, 12, 6, 3] : r % 6 === 0 ? [6, 3] : [3]).find(v => v <= c) ?? 3; }
    const r = a % 24;
    if (rest) return r === 0 ? fit(a % 48 === 0 ? [48, 24, 12, 6, 3] : [24, 12, 6, 3]) : r === 12 ? fit([12, 6, 3]) : r % 6 === 0 ? fit([6, 3]) : 3;
    if (r === 0) return fit(a % 96 === 0 ? [96, 72, 48, 36, 24, 18, 12, 6, 3] : [72, 48, 36, 24, 18, 12, 6, 3]);
    if (r === 12) return fit((a < 48 && a + 24 > 48 && bar.len === 96 ? [] : a < 48 && a + 36 > 48 && bar.len === 96 ? [24] : [36, 24]).concat(12, 6, 3));
    return r === 6 ? fit([18, 12, 6, 3]) : r === 18 ? fit([6, 3]) : 3;
  };
  const writeVoice = (gs, bar, tag) => { // gs: [{a,b,x:[Töne]}], lückenlos mit Pausen gefüllt
    const all = []; let t = 0; for (const g of gs) { if (g.a > t) all.push({ a: t, b: g.a, x: [] }); all.push(g); t = g.b; } if (t < bar.len) all.push({ a: t, b: bar.len, x: [] });
    if (all.length === 1 && !all[0].x.length) return [{ n: [], d: bar.len / 24, f: null, w: 'w', full: true }];
    const cuts = all.map(g => g.a), spans = [], inner = (a, n) => cuts.filter(c => c > a && c < a + n);
    if (!compound(bar.sig)) for (let a = 0; a + 24 <= bar.len; a += 24) {
      const two = a % 48 === 0 && a + 48 <= bar.len ? inner(a, 48) : [];
      if (two.length && two.every(c => c - a === 16 || c - a === 32)) { spans.push([a, a + 48]); a += 24; } else if (cuts.includes(a + 12)) { for (const h of [a, a + 12]) if (inner(h, 12).some(c => c % 3)) spans.push([h, h + 12]); } // Achtel plus Sechzehnteltriole
      else if (inner(a, 24).some(c => c % 3)) spans.push([a, a + 24]);
    }
    const out = [];
    for (const g of all) for (let p = g.a, first = true; p < g.b; first = false) {
      const s = spans.find(([a, b]) => p >= a && p < b), stop = Math.min(g.b, s ? s[1] : spans.find(([a]) => a > p)?.[0] ?? g.b);
      const v = s ? [32, 16, ...(g.x.length ? [12] : []), 8, 4].find(v => v <= stop - p) ?? stop - p : Math.min(stop - p, pieceLen(p, stop, bar, !g.x.length)), w = s ? W3[v] ?? '16' : W[v] ?? '32';
      const e = { n: g.x.map(x => x.name), d: v / 24, f: first && g.x.length && g.x.every(x => x.f && !x.tin) ? g.x.map(x => x.f) : null, w };
      if (s) e.tup = tag + s[0]; const tie = g.x.map(x => !first || x.tin); if (tie.some(Boolean)) e.tie = tie;
      out.push(e); p += v;
    }
    return out;
  };
  const writeHand = (notes, B) => {
    const per = B.map(() => []);
    for (const n of notes) for (let i = barOf(B, n.on); i < B.length && B[i].t < n.off; i++) per[i].push({ src: n, m: n.m, name: n.name, f: n.f, v: n.v, a: Math.max(0, n.on - B[i].t), b: Math.min(B[i].len, n.off - B[i].t), tin: n.on < B[i].t });
    return per.map((segs, i) => {
      const groups = by => { const m = new Map(); for (const s of segs.filter(s => !s.src.cut)) { const k = `${s.a}:${s.b}:${by ? s.v : ''}`; if (!m.has(k)) m.set(k, { a: s.a, b: s.b, v: s.v, x: [] }); m.get(k).x.push(s); } return [...m.values()].sort((p, q) => p.a - q.a || q.b - p.b); };
      const clean = l => l.every((g, k) => !k || l[k - 1].b <= g.a); let V = [[], []];
      const one = groups(false), vs = [...new Set(segs.map(s => s.v))].sort((a, b) => a - b), hint = vs.map(v => groups(true).filter(g => g.v === v));
      if (clean(one)) V[0] = one; else if (vs.length === 2 && hint.every(clean)) V = hint;
      else for (const g of one) {
        const k = V.findIndex(l => !l.length || l.at(-1).b <= g.a); if (k >= 0) { V[k].push(g); continue; }
        const same = V.find(l => l.at(-1).a === g.a);
        if (same) { same.at(-1).x.push(...g.x); if (g.b !== same.at(-1).b) g.x.forEach(s => { if (s.src.off > B[i].t + same.at(-1).b) s.src.cut = true; }); continue; }
        const l = V[0].at(-1).b <= V[1].at(-1).b ? V[0] : V[1]; l.at(-1).b = g.a; l.at(-1).x.forEach(s => { s.src.cut = true; }); l.push(g);
      }
      const avg = l => { const x = l.flatMap(g => g.x.map(s => s.m)); return x.reduce((a, b) => a + b, 0) / x.length; };
      if (V[1].length && (!V[0].length || avg(V[1]) > avg(V[0]))) V.reverse();
      V.forEach(l => l.forEach(g => g.x.sort((a, b) => a.m - b.m)));
      const a = writeVoice(V[0], B[i], 'a'); if (!V[1].length) return [a];
      const b = writeVoice(V[1], B[i], 'b'); let t = 0;
      a.forEach(e => { if (!e.n.length && !e.tup && V[1].some(g => g.a < t + e.d * 24 && g.b > t)) e.hide = true; t += e.d * 24; }); b.forEach(e => { if (!e.n.length && !e.tup) e.hide = true; });
      return [a, b];
    });
  };

  const fold = m => { while (m > 84) m -= 12; while (m < 36) m += 12; return m; };
  const cache = new WeakMap();
  const imported = d => {
    if (cache.has(d)) return cache.get(d);
    const all = barList(d), from = Math.max(0, Math.min(d.from ?? 0, all.length - 1)), to = Math.max(from, Math.min(d.to ?? all.length - 1, all.length - 1)), B = all.slice(from, to + 1).map(b => ({ t: (b.t - all[from].t) / 20, len: b.len / 20, sig: b.sig }));
    const end = B.at(-1).t + B.at(-1).len, take = role => d.tracks.flatMap((t, i) => d.roles[i] !== role ? [] : t.n.map(([m, on, len, name = 0, v = 1, f = 0]) => ({ m, name, v: v + i * 100, f, on: (on - all[from].t) / 20, off: (on + len - all[from].t) / 20 }))).filter(n => n.on > -1 && n.on < end - .5).map(n => ({ ...n, on: Math.max(0, n.on), off: Math.min(end, n.off) }));
    const spell = m => { const pc = m % 12; let p = d.key - 3; while (((p * 7 % 12) + 12) % 12 !== pc) p++; const a = Math.floor((p + 1) / 7), l = Object.keys(FIFTHS).find(k => FIFTHS[k] === p - 7 * a); return l + acc(a) + (Math.floor((m - a) / 12) - 1); };
    const s = take('s'); split(s);
    const H = Object.fromEntries(['r', 'l'].map(h => {
      const ns = [...take(h), ...s.filter(n => n.h === h)];
      for (const n of ns) { const raw = n.m, m = d.fold ? fold(raw) : Math.min(108, Math.max(21, raw)); n.m = m; n.name = n.name && /\d$/.test(n.name) && m >= 21 ? n.name.replace(/-?\d$/, o => +o + (m - raw) / 12) : 0; if (!n.name || !/^[a-g](##|bb|#|b)?\d$/.test(n.name)) n.name = spell(m); }
      quantize(ns, B, d.midi); return [h, ns.filter(n => n.on < end)];
    }));
    // Jede Taste nur einmal gleichzeitig: der längere Ton bleibt
    const seen = new Map(); for (const h of ['r', 'l']) for (const n of H[h]) { const k = n.on + ':' + n.m, o = seen.get(k); if (!o) seen.set(k, n); else if (n.off > o.off) { o.gone = true; seen.set(k, n); } else n.gone = true; }
    for (const h of ['r', 'l']) { H[h] = H[h].filter(n => !n.gone).sort((a, b) => a.on - b.on); const last = new Map(); for (const n of H[h]) { const o = last.get(n.m); if (o && o.off > n.on) o.off = n.on; last.set(n.m, n); } }
    const R = writeHand(H.r, B), L = writeHand(H.l, B);
    const bars = B.map((b, i) => ({ r: R[i][0], l: L[i][0], ...(R[i][1] && { r2: R[i][1] }), ...(L[i][1] && { l2: L[i][1] }), ts: b.len / 24, sig: b.sig, chords: [] }));
    for (const [t, c] of d.chords) { const x = (t - all[from].t) / 20; if (x >= 0 && x < end) { const i = barOf(B, x); bars[i].chords.push([(x - B[i].t) / 24, c]); } }
    const back = take('b').map(n => ({ midi: Math.min(108, Math.max(21, n.m)), t: n.on / 24, d: (n.off - n.on) / 24, bar: barOf(B, n.on) }));
    const sec = end / 24 * 60 / d.tempo, rate = h => new Set(H[h].map(n => n.on)).size / sec, both = H.r.length && H.l.length;
    const level = Math.min(5, 1 + (rate('r') > 1.2) + (Math.max(rate('r'), rate('l')) > 2.5) + (both && rate('l') > .8) + (bars.some(b => b.r2 || b.l2) || Math.abs(d.key) > 3));
    const p = { id: d.id, cat: 'own', level, title: d.title, by: d.by, sub: from || to < all.length - 1 ? `Takte ${from + 1} bis ${to + 1}` : '', hint: 'Lange Songs lernst du leichter in Abschnitten. Stelle dafür unter „Takte“ einen Bereich ein.',
      ts: bars[0].ts, key: KEYS[d.key + 7], tempo: d.tempo, bars, back: back.length ? back : null, only: both ? null : H.r.length ? 'r' : 'l', def: d };
    cache.set(d, p); return p;
  };
  // Töne der Hände ausserhalb von 49 Tasten
  const outside = d => d.tracks.reduce((a, t, i) => a + ('rls'.includes(d.roles[i] || '-') ? t.n.filter(n => n[0] < 36 || n[0] > 84).length : 0), 0);
  const barCount = d => d.bars.reduce((a, b) => a + (b[2] ?? 1), 0);
  // Song als MIDI-Datei: eine Spur für Tempo und Taktarten, dann eine pro Stimme
  const toMidi = d => {
    const num = (v, n) => Array.from({ length: n }, (_, i) => v >> 8 * (n - 1 - i) & 255), vlq = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; };
    const str = s => { const u = [...new TextEncoder().encode(s)]; return [...vlq(u.length), ...u]; };
    const chunk = ev => { let t = 0; const b = []; for (const [at, , x] of ev.sort((a, b) => a[0] - b[0] || a[1] - b[1])) { b.push(...vlq(at - t)); for (const v of x) b.push(v); t = at; } b.push(0, 255, 47, 0); return [77, 84, 114, 107, ...num(b.length, 4)].concat(b); };
    const head = [[0, 0, [255, 3, ...str(d.title)]], [0, 0, [255, 81, 3, ...num(Math.round(6e7 / d.tempo), 3)]], [0, 0, [255, 89, 2, d.key & 255, 0]]]; let sig = ''; for (const b of barList(d)) if (b.sig !== sig) { sig = b.sig; const [n, m] = sig.split('/').map(Number); head.push([Math.round(b.t), 0, [255, 88, 4, n, Math.log2(m), 24, 8]]); }
    const tracks = d.tracks.map((t, i) => { const ch = i % 15 + (i % 15 > 8); return chunk([[0, 0, [255, 3, ...str(t.name)]], ...t.n.flatMap(([m, on, len]) => [[Math.round(on), 2, [0x90 | ch, m, 80]], [Math.round(on + len), 1, [0x80 | ch, m, 0]]])]); });
    return Uint8Array.from([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, ...num(tracks.length + 1, 2), ...num(Q, 2)].concat(chunk(head), ...tracks));
  };
  Object.assign(KL, { imports: { read, readPhotos, finish, outside, barCount, toMidi }, imported });
})();
