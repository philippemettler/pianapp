// Notenbild -> Takte. Eingabe sind die Zeichnungen aus pdfshapes.js, Ausgabe dieselbe Struktur wie beim Lesen von MusicXML (siehe import.js, assemble).
// Ablauf: Notenlinien, Systeme, Taktstriche, Zeichen, Töne mit Hals und Balken, dann die Zeiten so, dass jeder Takt aufgeht.
(() => {
  const Q = 480, by = f => (a, b) => f(a) - f(b), sum = a => a.reduce((x, y) => x + y, 0), med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
  const near = (a, b, t) => Math.abs(a - b) <= t, LET = 'cdefgab';

  // ---------- Notenlinien und Systeme ----------
  const layout = P => {
    const H = [], V = [];
    for (const [x1, y1, x2, y2, w] of P.lines) { const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1); if (dx > 1 && dy <= dx * .01 + .02) H.push({ x0: Math.min(x1, x2), x1: Math.max(x1, x2), y: (y1 + y2) / 2, w }); else if (dy > 1 && dx <= dy * .01 + .02) V.push({ x: (x1 + x2) / 2, y0: Math.min(y1, y2), y1: Math.max(y1, y2), w }); }
    for (const s of P.shapes) { if (s.thin) continue; const w = s.x1 - s.x0, h = s.y1 - s.y0; if (h < 1.7 && w > 5 * h && w > 2) H.push({ x0: s.x0, x1: s.x1, y: (s.y0 + s.y1) / 2, w: h }); else if (w < 6 && h > 3.5 * w && h > 4 && sum(s.c.map(c => Math.abs(area(c)))) > .8 * w * h) V.push({ x: (s.x0 + s.x1) / 2, y0: s.y0, y1: s.y1, w }); }
    const rows = []; for (const h of [...H].sort((a, b) => a.y - b.y)) { const r = rows.findLast(r => near(r.y, h.y, .25)); if (r) r.l.push(h); else rows.push({ y: h.y, l: [h] }); }
    const long = rows.flatMap(r => { const o = []; for (const h of r.l.sort(by(h => h.x0))) { const p = o.at(-1); if (p && h.x0 - p.x1 < 2) p.x1 = Math.max(p.x1, h.x1); else o.push({ y: r.y, x0: h.x0, x1: h.x1 }); } return o; }).filter(h => h.x1 - h.x0 > 30);
    const staves = [], used = new Set();
    long.forEach((a, i) => {
      if (used.has(a)) return;
      for (let j = i + 1; j < long.length && long[j].y - a.y < 18; j++) {
        const s = long[j].y - a.y; if (s < 2 || used.has(long[j])) continue;
        const five = [a]; for (let k = 1; k < 5; k++) { const l = long.find(b => !used.has(b) && near(b.y, a.y + k * s, .08 * s + .15) && near(b.x0, a.x0, 2.5) && near(b.x1, a.x1, 2.5)); if (l) five.push(l); }
        if (five.length === 5) { five.forEach(l => used.add(l)); staves.push({ x0: a.x0, x1: a.x1, top: a.y, bot: five[4].y, sp: (five[4].y - a.y) / 4 }); break; }
      }
    });
    staves.sort(by(s => s.top)); if (!staves.length) return { staves, systems: [], H, V };
    const sp = med(staves.map(s => s.sp)), cols = [];
    for (const v of [...V].sort((a, b) => a.y0 - b.y0)) { const c = cols.find(c => near(c.x, v.x, .4) && v.y0 - c.y1 < .5 * sp); if (c) { c.y1 = Math.max(c.y1, v.y1); c.w = Math.max(c.w, v.w); } else cols.push({ ...v }); }
    const links = (a, b) => cols.filter(c => c.y0 <= a.top + .6 * sp && c.y1 >= b.bot - .6 * sp), systems = [];
    for (const s of staves) {
      const y = systems.at(-1), p = y?.staves.at(-1), l = p && near(p.x0, s.x0, 4 * sp) ? links(p, s) : [];
      const brace = p && !l.length && P.shapes.some(q => q.x1 < s.x0 + sp && q.x0 > s.x0 - 5 * sp && q.y0 < p.top + sp && q.y1 > s.bot - sp && q.y1 - q.y0 < 40 * sp);
      if (l.length || brace) { s.join = brace || l.some(c => c.x > s.x0 + 2 * sp); y.staves.push(s); } else systems.push({ staves: [s] });
    }
    return { staves, systems, H, V, cols, sp };
  };
  const area = c => { let a = 0; for (let i = 0, L = c.length; i < L; i += 2) { const j = (i + 2) % L; a += c[i] * c[j + 1] - c[j] * c[i + 1]; } return a / 2; };
  const cut = (cs, x) => { const ys = []; for (const c of cs) for (let i = 0, L = c.length; i < L; i += 2) { const j = (i + 2) % L, a = c[i], b = c[j]; if ((a <= x) !== (b <= x)) ys.push(c[i + 1] + (x - a) / (b - a) * (c[j + 1] - c[i + 1])); } return ys.length < 2 ? null : [Math.min(...ys), Math.max(...ys)]; };
  const beamOf = (s, sp) => { // Balken: gerade, gleich dick
    const w = s.x1 - s.x0; if (w < .5 * sp || s.glyph || s.thin) return null; const c = [.08, .5, .92].map(f => cut(s.c, s.x0 + f * w)); if (c.some(x => !x)) return null;
    const t = c.map(([a, b]) => b - a), m = c.map(([a, b]) => (a + b) / 2); if (t.some(v => v < .22 * sp || v > .85 * sp) || Math.max(...t) - Math.min(...t) > .14 * sp || Math.abs(m[0] + m[2] - 2 * m[1]) > .12 * sp) return null;
    const k = (m[2] - m[0]) / (.84 * w); if (Math.abs(k) > 1.2) return null; return { x0: s.x0, x1: s.x1, at: x => m[1] + k * (x - s.x0 - w / 2) };
  };

  // ---------- Text ----------
  const words = P => {
    const out = []; let w = null;
    for (const c of P.chars) {
      if (!c.u.trim() && w) { w.gap = true; w.x1 = Math.max(w.x1, c.x + c.w); continue; } if (!c.u.trim()) continue;
      if (w && near(c.y, w.y, .15 * c.s) && near(c.s, w.s, .3 * c.s) && c.x - w.x1 > -.35 * c.s && c.x - w.x1 < .22 * c.s && !w.gap) { w.t += c.u; w.i.push(c.i); w.x1 = c.x + c.w; }
      else out.push(w = { t: c.u, x0: c.x, x1: c.x + c.w, y: c.y, s: c.s, i: [c.i] });
    }
    const lines = []; for (const w of [...out].sort(by(w => w.x0))) { const l = lines.find(l => near(l.y, w.y, .2 * w.s) && w.x0 - l.x1 < 1.1 * Math.max(w.s, l.s) && w.x0 - l.x1 > -.5 * w.s); if (l) { l.t += ' ' + w.t; l.x1 = w.x1; l.s = Math.max(l.s, w.s); l.w.push(w); } else lines.push({ ...w, w: [w] }); }
    return { words: out, lines };
  };
  const isText = w => /\p{L}{3}/u.test(w.t) || (/^\p{L}+$/u.test(w.t) && w.t.length === 2 && !/[\ue000-\uf8ff]/.test(w.t));

  // ---------- Rhythmus: Zeiten so wählen, dass jede Stimme lückenlos weitergeht und der Takt voll wird ----------
  const EPS = 4;
  const solve = (evs, T, loose) => {
    const cols = []; for (const e of [...evs].sort(by(e => e.x))) { const c = cols.at(-1); if (c && e.x - c.x < .55) c.e.push(e); else cols.push({ x: e.x, e: [e] }); }
    let S = [{ t: 0, open: [], cost: 0, at: [], prev: -99, had: new Set() }];
    for (const [ci, c] of cols.entries()) {
      const next = new Map();
      for (const s of S) {
        const cand = new Map(); if (!ci) cand.set(0, 0); else { for (const o of s.open) if (o.end > s.t + EPS) cand.set([...cand.keys()].find(k => near(k, o.end, EPS)) ?? o.end, 0); if (c.x - s.prev < 3.4) cand.set(s.t, c.x - s.prev < 1.4 ? .15 : c.x - s.prev < 2.1 ? .6 : .9); if (!cand.size) cand.set(Math.max(s.t, ...s.open.map(o => o.end)), 1); }
        for (const [t, extra] of cand) {
          let cost = s.cost + extra, open = s.open.map(o => ({ ...o })); const same = near(t, s.t, EPS) && ci > 0;
          for (const e of c.e) {
            const mine = open.filter(o => o.st === e.st);
            const fit = mine.filter(o => near(o.end, t, EPS)).sort((a, b) => (a.used || 0) - (b.used || 0) || (a.dir !== e.dir) - (b.dir !== e.dir))[0];
            if (same && mine.some(o => o.from === t && o.dir && o.dir === e.dir)) cost += 2.5;
            if (fit) { cost += fit.used ? .3 : fit.dir && e.dir && fit.dir !== e.dir ? .1 : 0; fit.used = 1; }
            else if (t > EPS) cost += mine.length ? mine.some(o => o.end > t + EPS && o.from < t - EPS && (o.dir === e.dir || !e.dir)) ? 1.6 : .8 : s.had.has(e.st) ? 1.2 : .9;
          }
          const keep = []; let drop = 0;
          for (const o of open) { if (o.end > t + EPS || (near(o.end, t, EPS) && !o.used)) keep.push(o); else if (!o.used) drop += open.some(p => p !== o && p.st === o.st && (p.used || p.end > t + EPS)) ? .25 : .9; }
          cost += drop; for (const e of c.e) keep.push({ st: e.st, dir: e.dir, from: t, end: t + e.d });
          const had = new Set(s.had); c.e.forEach(e => had.add(e.st)); const n = { t, open: keep, cost, at: [...s.at, t], prev: c.x, had }, key = Math.round(t) + '|' + keep.map(o => o.st + (o.dir || '') + Math.round(o.end)).sort().join();
          if (!(next.get(key)?.cost <= cost)) next.set(key, n);
        }
      }
      S = [...next.values()].sort(by(s => s.cost)).slice(0, 30);
    }
    let best = null;
    for (const s of S) for (const L of new Set([T, ...s.open.map(o => o.end)])) {
      if (L < s.t + EPS) continue; let cost = s.cost + (near(L, T, EPS) ? 0 : loose && L < T ? .4 : 1.7); for (const st of s.had) { const m = s.open.filter(o => o.st === st), ok = m.some(o => near(o.end, L, EPS)); cost += ok ? 0 : 1; for (const o of m) cost += o.end > L + EPS ? 1.5 : o.end < L - EPS && ok ? .25 : 0; }
      if (!best || cost < best.cost - 1e-9) best = { cost, at: s.at, len: L };
    }
    const time = new Map(); cols.forEach((c, i) => c.e.forEach(e => time.set(e, best.at[i]))); return { cost: best.cost, len: best.len, time };
  };
  const RATIO = { 2: 3 / 2, 3: 2 / 3, 4: 3 / 4, 5: 4 / 5, 6: 2 / 3, 7: 4 / 7, 9: 8 / 9, 10: 4 / 5, 11: 8 / 11, 12: 2 / 3 };
  const rhythm = (evs, T, marks, loose) => {
    const run = on => { evs.forEach(e => { e.d = e.base; }); const used = new Set(); for (const g of on) if (!g.e.some(e => used.has(e))) for (const e of g.e) { used.add(e); e.d = e.base * RATIO[g.n]; } const r = solve(evs, T, loose); r.cost += sum(on.map(g => g.pen)); return r; };
    let on = marks.filter(m => m.sure), best = run(on); if (best.cost < .3) { return best; }
    const packs = [...marks.map(m => [m]), ...[...new Set(marks.map(m => m.set))].map(s => marks.filter(m => m.set === s)), ...(marks.some(m => m.pen > 0) ? [marks.filter(m => m.pen > 0)] : [])];
    for (let round = 0; round < 6 && best.cost > .3; round++) {
      let better = null;
      for (const p of packs) for (const add of [true, false]) { const o = add ? [...on, ...p.filter(m => !on.includes(m))] : on.filter(m => !p.includes(m)); if (o.length === on.length) continue; const r = run(o); if (r.cost < (better?.r.cost ?? best.cost) - .05) better = { r, o }; }
      if (!better) break; best = better.r; on = better.o;
    }
    return run(on);
  };

  const CLEF = { G: [30, 0], 'G-': [30, -12], 'G+': [30, 12], 'G++': [30, 24], F: [18, 0], 'F-': [18, -12], 'F+': [18, 12] };
  const FL = { 8: 1, 16: 2, 32: 3, 64: 4 }, REST = { r0: 8, r4: 1, r8: .5, r16: .25, r32: .125, r64: .0625 }, ALT = { '#': 1, b: -1, n: 0, '##': 2, bb: -2 };

  // Alles, was auf einer Seite zu den Systemen gehört
  const readPage = (P, L) => {
    const { systems, V, H, cols } = L, T = words(P), cache = new Map(), inWord = new Set(T.words.filter(isText).flatMap(w => w.i));
    const all = L.staves, distTo = (s, y) => Math.max(0, s.top - y, y - s.bot), nearest = (x, y) => all.reduce((b, s) => distTo(s, y) < distTo(b, y) ? s : b);
    const G = [], beams = [], curves = [];
    P.shapes.forEach((s, i) => {
      if (inWord.has(i)) return; const cx = (s.x0 + s.x1) / 2, cy = (s.y0 + s.y1) / 2, st = nearest(cx, cy), sp = st.sp; if (distTo(st, cy) > 14 * sp) return;
      if (!s.glyph) { const b = beamOf(s, sp); if (b) beams.push(b); }
      if (s.curve && !s.glyph && s.x1 - s.x0 > .35 * sp && (s.y1 - s.y0) < 1.2 * (s.x1 - s.x0)) { const pts = s.c.flat(), end = f => { const l = []; for (let k = 0; k < pts.length; k += 2) if (f(pts[k])) l.push(pts[k + 1]); return sum(l) / l.length; }, w = s.x1 - s.x0; if (s.thin || sum(s.c.map(c => Math.abs(area(c)))) < .5 * sp * w) curves.push({ x0: s.x0, x1: s.x1, y0: end(x => x < s.x0 + .04 * w), y1: end(x => x > s.x1 - .04 * w), st }); }
      if (s.thin) return;
      const key = s.glyph ? s.key + '|' + (s.size / sp).toFixed(1) : null; let k = key && cache.get(key); if (k === undefined || k === null) { k = KL.glyph.classify(s, sp); if (key) cache.set(key, k || false); }
      if (k && k.k !== '-') G.push({ k: k.k === 'G++' && s.uni !== '\ue054' ? 'G+' : k.k, /* 8 und 15 sind zu klein zum Unterscheiden, 15 ist sehr selten */ small: k.small, x0: s.x0, x1: s.x1, y0: s.y0, y1: s.y1, cx, cy, st, sp, i });
    });
    for (const [x1, y1, x2, y2, w] of P.lines) { const sp = L.sp; if (w > .3 * sp && w < .8 * sp && Math.abs(x2 - x1) > .6 * sp && Math.abs(y2 - y1) < Math.abs(x2 - x1)) beams.push({ x0: Math.min(x1, x2), x1: Math.max(x1, x2), at: x => y1 + (x - x1) / (x2 - x1) * (y2 - y1) }); }
    // Die Note einer Tempoangabe gehört nicht zur Musik
    for (const w of T.words) if (/^[=≈]/.test(w.t)) for (let i = G.length - 1; i >= 0; i--) if (G[i].cx < w.x0 && G[i].cx > w.x0 - 3 * w.s && near(G[i].cy, w.y - .3 * w.s, 1.1 * w.s) && distTo(G[i].st, G[i].cy) > .5 * G[i].sp) { G[i].k = 'tempo ' + G[i].k; }
    const pick = f => G.filter(g => f(g.k, g)), heads = []; for (const h of pick(k => /^n[0-9x]/.test(k))) if (!h.small && !heads.some(o => o.k === h.k && near(o.cx, h.cx, .15 * h.sp) && near(o.cy, h.cy, .15 * h.sp))) heads.push(h);
    // Köpfe zwischen zwei Systemen: Hilfslinien entscheiden
    const ledger = (h, s) => { const n = Math.floor((distTo(s, h.cy) + .3 * s.sp) / s.sp); let ok = 0; for (let i = 1; i <= n; i++) { const y = h.cy < s.top ? s.top - i * s.sp : s.bot + i * s.sp; if (H.some(l => near(l.y, y, .2 * s.sp) && l.x0 < h.cx && l.x1 > h.cx && l.x1 - l.x0 < 6 * s.sp)) ok++; } return n ? ok / n : 1; };
    for (const h of heads) {
      const i = all.indexOf(h.st), o = h.cy < h.st.top ? all[i - 1] : h.cy > h.st.bot ? all[i + 1] : null; if (o && ledger(h, o) > ledger(h, h.st) + .01) h.st = o;
      h.sp = h.st.sp; h.pos = Math.round((h.st.bot - h.cy) / (h.sp / 2));
    }

    // Hälse und Töne
    const isBar = v => { const e = y => all.some(s => near(s.top, y, .4 * s.sp) || near(s.bot, y, .4 * s.sp)), s = all.find(s => v.y0 <= s.top + .4 * s.sp && v.y1 >= s.bot - .4 * s.sp && v.x > s.x0 - 3 * s.sp && v.x < s.x1 + 2 * s.sp); return s && e(v.y0) && e(v.y1) ? s : null; };
    const touch = (v, h) => (near(v.x, h.x0, .28 * h.sp) || near(v.x, h.x1, .28 * h.sp)) && v.y0 < h.cy + .7 * h.sp && v.y1 > h.cy - .7 * h.sp;
    const stems = []; for (const v of V) { const sp = L.sp; if (v.w > .35 * sp || v.y1 - v.y0 < 1.3 * sp) continue; const hs = heads.filter(h => h.k !== 'n1' && h.k !== 'n0' && touch(v, h)); if (hs.length && !stems.some(s => near(s.x, v.x, .1 * sp) && near(s.y0, v.y0, .3 * sp) && near(s.y1, v.y1, .3 * sp))) stems.push({ ...v, hs }); }
    const stemmed = new Set(), events = [];
    for (const s of stems) {
      let hs = s.hs; if (new Set(hs.map(h => h.k === 'n2')).size > 1) { // Zwei Stimmen teilen sich den Platz: Balken und Fähnchen gehören zu schwarzen Köpfen
        const sp = hs[0].sp, black = beams.some(b => b.x0 - .25 * sp <= s.x && b.x1 + .25 * sp >= s.x && b.at(s.x) > s.y0 - .6 * sp && b.at(s.x) < s.y1 + .6 * sp && Math.min(...hs.map(h => Math.abs(h.cy - b.at(s.x)))) > sp) || pick(k => /^[ud]\d/.test(k)).some(g => near(g.x0, s.x, .35 * sp) && g.y0 < s.y1 && g.y1 > s.y0); hs = hs.filter(h => (h.k === 'n2') !== black);
      }
      const top = Math.min(...hs.map(h => h.cy)), bot = Math.max(...hs.map(h => h.cy)), up = top - s.y0 > s.y1 - bot, sp = hs[0].sp, tip = up ? s.y0 : s.y1, room = up ? top - s.y0 : s.y1 - bot; if (room < 1 * sp) continue;
      hs.forEach(h => stemmed.add(h));
      const bs = beams.filter(b => b.x0 - .25 * sp <= s.x && b.x1 + .25 * sp >= s.x && (y => up ? y > s.y0 - .6 * sp && y < top - .3 * sp : y < s.y1 + .6 * sp && y > bot + .3 * sp)(b.at(s.x))), lev = [];
      for (const b of bs) { const y = b.at(Math.min(b.x1, Math.max(b.x0, s.x))); if (!lev.some(v => near(v, y, .35 * sp))) lev.push(y); }
      const fl = sum(pick(k => /^[ud]\d/.test(k)).filter(g => near(g.x0, s.x, .35 * sp) && (up ? near(g.y0, tip, 1.6 * sp) : near(g.y1, tip, 1.6 * sp)) && !g.small).map(g => FL[g.k.slice(1)])), half = hs[0].k === 'n2';
      const xs = hs.filter(h => up ? near(h.x1, s.x, .3 * sp) : near(h.x0, s.x, .3 * sp)), hw = med(hs.map(h => h.x1 - h.x0));
      events.push({ st: hs[0].st, hs, dir: up ? 1 : 2, px: xs.length ? xs[0].x0 : up ? s.x - hw : s.x, base: half && !((lev.length || fl) && hs.every(h => stems.some(o => o !== s && o.hs.includes(h)))) ? 2 * Q : Q / 2 ** (lev.length || fl), quick: !!(lev.length || fl), bs, tip, sx: s.x });
    }
    for (const h of heads) if (!stemmed.has(h)) { const w = h.k === 'n1' ? 4 : h.k === 'n0' ? 8 : h.k === 'n2' ? 2 : 1, e = events.find(e => e.free === h.k && e.st === h.st && near(e.hs[0].cx, h.cx, 1.35 * h.sp)); if (e) { e.hs.push(h); e.px = Math.min(e.px, h.x0); } else events.push({ st: h.st, hs: [h], dir: 0, free: h.k, px: h.x0, base: w * Q, bs: [] }); }
    for (const r of pick(k => /^r/.test(k)).filter(r => !r.small)) {
      let d = REST[r.k]; if (r.k === 'r1') { if (beams.some(b => near(b.x0, r.x0, .1) && events.some(e => e.bs.includes(b)))) continue; const f = (((r.cy - r.st.top) / r.sp) % 1 + 1) % 1; d = f < .5 ? 4 : 2; if (r.y1 - r.y0 < .28 * r.sp || r.y1 - r.y0 > .85 * r.sp || r.x1 - r.x0 < .8 * r.sp) continue; }
      if (r.k === 'r0' || distTo(r.st, r.cy) > 5 * r.sp) continue; events.push({ st: r.st, hs: [], rest: r, dir: 0, px: r.x0, base: d * Q, bs: [], whole: d === 4 });
    }
    // Punkte: beim Taktstrich Wiederholung, rechts neben Kopf oder Pause Verlängerung
    const dots = pick(k => k === '.').filter(d => d.x1 - d.x0 < .75 * d.sp && d.x1 - d.x0 > .22 * d.sp && near((d.x1 - d.x0) / (d.y1 - d.y0), 1, .3)), pairs = [];
    for (const d of dots) { const e = dots.find(e => e !== d && near(e.cx, d.cx, .15 * d.sp) && e.st === d.st && near(d.cy, d.st.top + 1.5 * d.sp, .3 * d.sp) && near(e.cy, d.st.top + 2.5 * d.sp, .3 * d.sp)); if (e && cols.some(c => near(c.x, d.cx, 1.6 * d.sp) && c.y0 < d.st.top + .5 * d.sp && c.y1 > d.st.bot - .5 * d.sp)) { pairs.push({ x: d.cx, st: d.st }); d.rep = e.rep = true; } }
    const owner = new Map();
    for (const d of dots) if (!d.rep) {
      let b = null; for (const e of events) for (const h of e.rest ? [e.rest] : e.hs) { const g = (d.x0 - h.x1) / d.sp, dy = Math.abs(d.cy - (e.rest ? Math.min(Math.max(d.cy, h.cy - .8 * d.sp), h.cy + .3 * d.sp) : h.cy)) / d.sp; if (g > -.15 && g < 2.3 && dy < .72) { const c = g + dy * .8; if (!b || c < b.c - 1e-6) b = { c, h, g }; } }
      if (b && heads.some(h => h !== b.h && near(h.cx, d.cx, (b.g > .7 ? .4 : .15) * d.sp) && Math.abs(h.cy - d.cy) > .6 * d.sp && Math.abs(h.cy - d.cy) < 1.9 * d.sp) && !dots.some(o => o !== d && near(o.cx, d.cx, .1 * d.sp) && !near(o.cy, d.cy, .2 * d.sp))) b = null; // Staccato des Nachbartons
      if (b && (b.g < 1.35 || dots.some(o => o !== d && owner.get(o) === b.h) || b.g < 1.8 && !heads.some(h => near(h.cx, d.cx, .4 * d.sp)))) owner.set(d, b.h);
    }
    for (const e of events) { let n = 0; for (const h of e.rest ? [e.rest] : e.hs) { if (e.quick && events.some(o => o !== e && !o.quick && o.hs.includes(h))) continue; const xs = []; for (const [d, o] of owner) if (o === h && !xs.some(x => near(x, d.cx, .2 * d.sp))) xs.push(d.cx); n = Math.max(n, xs.length); } n = Math.min(n, 2); if (e.whole && !n) continue; e.base *= 2 - .5 ** n; e.whole = false; }
    return { P, L, T, G, pick, heads, events, beams, curves, cols, isBar, pairs, touch };
  };

  // ---------- Von den Seiten zu den Takten ----------
  const score = pages => {
    const Ls = pages.map(layout), max = Math.max(0, ...Ls.flatMap(l => l.systems.map(s => s.staves.length))); if (!max) return null;
    const ms = [], ref = Ls.flatMap(l => l.systems).find(s => s.staves.length === max), labels = new Map(), idOf = []; let pi = -1, pos = 0;
    ref.staves.forEach((s, i) => { if (i && s.join && (max === 2 || pos === 1 && !(ref.staves[i + 1]?.join && max % 2))) pos++; else { pi++; pos = 1; } idOf[i] = pi * 10 + pos; labels.set(idOf[i], { pi, staff: pos, name: '' }); });
    for (const l of labels.values()) l.name = [...labels.values()].filter(x => x.pi === l.pi).length > 1 ? 'Klavier' : `Stimme ${l.pi + 1}`;
    const clef = Array(max).fill(null); let key = 0, sig = null, tempo = 0, firstKey = null, volta = null, ties = [], chordHits = 0; const meta = { title: '', by: '' };
    pages.forEach((P, pn) => {
      const L = Ls[pn]; if (!L.systems.length) return; const R = readPage(P, L), { T } = R;
      if (!ms.length) { // Titel und Urheber stehen über dem ersten System
        const head = T.lines.filter(l => l.y < L.staves[0].top - L.sp && /\p{L}{2}/u.test(l.t) && !/[=\ue000-\uf8ff]/.test(l.t)), big = head.reduce((a, l) => !a || l.s > a.s * 1.05 ? l : a, null); if (big && big.s > 1.8 * L.sp) meta.title = big.t.trim();
        const c = head.find(l => l !== big && l.x1 > .8 * P.w && l.x0 > .45 * P.w); if (c) meta.by = c.t.trim();
      }
      for (const l of T.lines) { const m = /(?:=|≈)\s*(?:ca\.?|c\.)?\s*(\d{2,3})\b/.exec(l.t.replace(/[\ue080-\ue089]/g, c => c.charCodeAt(0) - 0xe080)); if (m && !tempo) { const b = l.t.slice(0, m.index), x = T.words.find(w => w.t.includes('='))?.x0 ?? l.x1, g = R.G.filter(g => g.k.startsWith('tempo') && near(g.cy, l.y, 1.6 * l.s) && g.cx < x && g.cx > x - 3 * l.s).map(g => ({ k: g.k.slice(6) })); const u = /[\ue1d3\ueca3]/.test(b) || g.some(g => g.k === 'n2') ? 2 : /[\ue1d7\ueca7]/.test(b) || g.some(g => /^u8/.test(g.k)) ? .5 : 1, dot = /[\ue1e7\uecb7]/.test(b) || g.some(g => g.k === '.'); tempo = +m[1] * u * (dot ? 1.5 : 1); } }
      for (const [si, S] of L.systems.entries()) {
        const off = max - S.staves.length, sts = S.staves, sp = sts[0].sp, X1 = Math.max(...sts.map(s => s.x1)), X0 = Math.min(...sts.map(s => s.x0)), top = sts[0].top, bottom = sts.at(-1).bot, prevBot = L.systems[si - 1]?.staves.at(-1).bot ?? 0, nextTop = L.systems[si + 1]?.staves[0].top ?? P.h;
        const distOut = g => !sts.some(s => g.cy > s.top + .3 * sp && g.cy < s.bot - .3 * sp && g.y1 - g.y0 > 1.7 * sp), inSys = y => y > (prevBot + top) / 2 - (prevBot ? 0 : 1e3) && y < (bottom + nextTop) / 2, above = y => y < top + .5 * sp && y > (prevBot ? prevBot + .4 * sp : top - 16 * sp);
        const E = R.events.filter(e => sts.includes(e.st)), hsAll = E.flatMap(e => e.hs);
        // Taktstriche
        const lines = R.cols.filter(c => { const s = R.isBar(c); return s && sts.includes(s) && !(c.w < .35 * sp && c.y1 - c.y0 < 5 * sp && hsAll.some(h => R.touch(c, h) && (near(h.cy, c.y0, .8 * sp) || near(h.cy, c.y1, .8 * sp)))); }).sort(by(c => c.x)), bars = [];
        for (const c of lines) { const b = bars.at(-1); if (b && c.x - b.x1 < 1.3 * sp) { b.x1 = Math.max(b.x1, c.x); b.l.push(c); } else bars.push({ x0: c.x, x1: c.x, l: [c] }); }
        const B = bars.filter(b => sts.filter(s => b.l.some(c => c.y0 < s.top + .5 * sp && c.y1 > s.bot - .5 * sp)).length * 2 > sts.length || b.x0 < X0 + sp);
        for (const b of B) { b.back = R.pairs.some(p => sts.includes(p.st) && p.x < b.x0 && p.x > b.x0 - 1.7 * sp); b.fwd = R.pairs.some(p => sts.includes(p.st) && p.x > b.x1 && p.x < b.x1 + 1.7 * sp); }
        const clefs = sts.map(s => R.pick(k => /^[GFC]/.test(k)).filter(g => g.st === s && g.cy > s.top - 2 * sp && g.cy < s.bot + 2 * sp).sort(by(g => g.x0)).map(g => {
          let [base, sh] = CLEF[g.k] ?? [28 - Math.round((s.bot - g.cy) / (s.sp / 2)), 0]; if (/^[GF]$/.test(g.k)) { const e = T.words.find(w => w.t === '8' && w.x0 > g.x0 - sp && w.x1 < g.x1 + sp && (near(w.y, g.y1, 2.2 * sp) || near(w.y, g.y0, 1.5 * sp))); if (e) sh = e.y > s.bot ? -12 : 12; } return { x: g.x0, x1: g.x1, base, sh }; }));
        const clefAt = (i, x) => clefs[i].findLast(c => c.x < x) ?? clef[off + i] ?? { base: i ? 18 : 30, sh: 0 };
        // Oktavzeichen
        const ott = []; const dash = (x, y) => { let e = x, go = true; while (go) { go = false; for (const h of P.lines) if (near(h[1], y, 1.6 * sp) && near(h[3], h[1], .1) && Math.min(h[0], h[2]) < e + 2.6 * sp && Math.max(h[0], h[2]) > e + .05 && !sts.some(s => h[1] > s.top - .3 * sp && h[1] < s.bot + .3 * sp) && Math.max(h[0], h[2]) - Math.min(h[0], h[2]) > .3 * sp) { e = Math.max(h[0], h[2]); go = true; } } return e; };
        for (const w of [...T.words.filter(w => /^\(?(8|15)(v?a|v?b|m?a|m?b)?\.?\)?$/i.test(w.t) || /^[\ue510-\ue51e]+$/.test(w.t)).map(w => ({ x0: w.x0, x1: w.x1, y: w.y - .3 * w.s, t: w.t })), ...R.pick(k => /^o/.test(k)).map(g => ({ x0: g.x0, x1: g.x1, y: g.cy, t: g.k.slice(1) }))]) {
          if (!inSys(w.y) || clefs.some(l => l.some(c => w.x1 > c.x - .5 * sp && w.x0 < c.x1 + .3 * sp)) || sts.some(s => w.y > s.top - .2 * sp && w.y < s.bot + .2 * sp) || ott.some(o => near(o.x0, w.x0, 2 * sp) && near(o.y, w.y, 2 * sp))) continue; const x1 = dash(w.x1, w.y); if (!/v|m|[\ue511-\ue51e]/i.test(w.t) && (x1 < w.x1 + 3 * sp || w.x0 < X0 + 2 * sp)) continue;
          const below = sts.find(s => s.top > w.y), over = sts.findLast(s => s.bot < w.y), down = /b|[\ue51b-\ue51e]/i.test(w.t) || (!/a|[\ue511\ue512\ue515\ue516]/i.test(w.t) && over && (!below || w.y - over.bot < below.top - w.y)), s = down ? over : below; if (s) ott.push({ st: s, x0: w.x0 - .8 * sp, x1: Math.max(x1, w.x1) + .5 * sp, y: w.y, by: (/15|[\ue514-\ue516\ue51d\ue51e]/.test(w.t) ? 24 : 12) * (down ? -1 : 1) });
        }
        // Klammern für Schlüsse
        const digitsAt = h => { const d = R.pick(k => /^[td]\d/.test(k)).filter(g => g.x0 > h.x0 - .5 * sp && g.x0 < h.x0 + 4 * sp && g.y1 > h.y && g.y1 < h.y + 4 * sp).sort(by(g => g.x0)); return d.length ? { t: d.filter(g => near(g.y1, d[0].y1, .3 * sp)).map(g => g.k[1]).join(' ') } : null; }; // Ziffern aus der Notenschrift
        const brackets = []; for (const h of L.H) if (above(h.y) && h.x1 - h.x0 > 4 * sp && h.y < top - 1.2 * sp) { const w = T.words.filter(w => /^[1-9][.,\d ]*$/.test(w.t) && w.x0 > h.x0 - .5 * sp && w.x0 < h.x0 + 4 * sp && w.y > h.y && w.y < h.y + 4 * sp).sort(by(w => w.x0))[0] ?? digitsAt(h); if (w) brackets.push({ x0: h.x0, x1: h.x1, n: (w.t.match(/\d/g)).map(Number) }); else if (volta && h.x0 < X0 + 14 * sp && !ott.some(o => near(o.y, h.y, 1.6 * sp))) brackets.push({ x0: h.x0, x1: h.x1, n: volta }); }
        volta = null; const hook = [...T.lines, ...T.words].filter(l => inSys(l.y)), marks = (re, k, m, a, b) => { if (hook.some(l => re.test(l.t) && (l.x0 + l.x1) / 2 > a && (l.x0 + l.x1) / 2 <= b)) m[k] = true; };
        const seg = []; let a = { x1: X0, x0: X0, l: [] }; for (const b of B) { if (b.x1 < X0 + 1.5 * sp) { a = b; continue; } seg.push([a, b]); a = b; } if (E.some(e => e.px > a.x1)) seg.push([a, { x0: X1 + 5 * sp, x1: X1 + 5 * sp, l: [] }]); let fwd = false, first = true, own2 = null;
        for (const [a, b] of seg) {
          fwd ||= a.fwd; const ev = E.filter(e => e.px > a.x1 - .3 * sp && e.px < b.x0 - .1 * sp), x0 = a.x1, xe = Math.min(b.x0, ...ev.filter(e => !e.whole).map(e => e.px)), inB = g => g.cx > x0 && g.cx < b.x0 + (b.l.length ? 0 : 9 * sp);
          // Vorzeichnung
          const readKey = (s, i, run, x, first) => {
            const c = clefAt(i, x), sh = run.filter(g => g.k !== 'n'), t = sh[0]?.k; if (!run.length) return null; if (!sh.length) { if (run.length !== Math.abs(key) || first) return null; runs[i] = run; return 0; } if (t !== '#' && t !== 'b') return null;
            const order = t === '#' ? 'fcgdaeb' : 'beadgcf'; let n = 0; for (const g of sh) { const p = c.base + Math.round((s.bot - (t === 'b' ? g.y1 - .72 * s.sp : g.cy)) / (s.sp / 2)); if (g.k !== t || LET[(p % 7 + 7) % 7] !== order[n]) break; n++; } if (n === sh.length || n > 1) runs[i] = run;
            return n ? t === '#' ? n : -n : null;
          };
          const sigG = new Set(), runs = [], sigOf = (s, i) => {
            const own = clefs[i].filter(c => c.x > x0 - sp && c.x < xe), start = Math.max(x0, ...(first ? own.slice(0, 1) : own).map(c => c.x1)), accs = R.pick(k => k in ALT).filter(g => g.st === s && !g.small && inB(g) && g.x0 > start - .3 * sp && g.x1 < xe + sp).sort(by(g => g.x0)), run = []; let x = start + 2.6 * sp;
            for (const g of accs) { if (g.x0 - x > (run.length ? 1.3 : .8) * sp) break; if (heads(g)) break; run.push(g); x = g.x1; }
            return readKey(s, i, run, start + sp, first);
          };
          const heads = g => hsAll.some(h => h.st === g.st && h.x0 > g.cx && h.x0 - g.x1 < .75 * sp && near(h.cy, g.k === 'b' || g.k === 'bb' ? g.y1 - .72 * sp : g.cy, .45 * sp));
          const ks = sts.map(sigOf), found = ks.filter(k => k !== null);
          if (first || found.length * 2 > sts.length || (found.length && sts.length === 1)) { const cnt = new Map(); ks.forEach(k => cnt.set(k ?? (first ? 0 : key), (cnt.get(k ?? (first ? 0 : key)) || 0) + 1)); const l = [...cnt].sort((p, q) => q[1] - p[1] || (q[0] === key) - (p[0] === key) || Math.abs(q[0]) - Math.abs(p[0])); key = l[0][0]; runs.forEach(r => r?.forEach(g => sigG.add(g))); own2 = sts.length === 2 && cnt.size === 2 ? ks.map(k => k ?? (first ? 0 : key)) : null; }
          first = false; if (firstKey === null) firstKey = key;
          // Taktart
          const tsig = s => { const d = R.pick(k => /^d\d$|^t\di$/.test(k)).filter(g => g.st === s && inB(g) && g.x1 < xe + .5 * sp && g.y1 - g.y0 > 1.3 * sp), row = y => { const r = d.filter(g => near(g.cy, s.top + y * s.sp, .45 * s.sp)).sort(by(g => g.x0)); return r.length ? +r.filter((g, i) => g.x0 - r[0].x0 < 3.5 * sp).map(g => g.k[1]).join('') : 0; }, n = row(1), m = row(3); if (n && [1, 2, 4, 8, 16, 32].includes(m)) return n + '/' + m; const c = R.pick(k => k === 'tC' || k === 't2').find(g => g.st === s && inB(g) && g.x1 < xe + .5 * sp && near(g.cy, s.top + 2 * s.sp, .6 * s.sp)); return c ? c.k === 'tC' ? '4/4' : '2/2' : null; };
          sig = sts.map(tsig).find(Boolean) ?? sig;
          if (!ev.length) { if (b.back && ms.length) ms.at(-1).back = 2; continue; }
          const [n, m] = (sig || '4/4').split('/').map(Number), full = n * 4 / m * Q, M = { len: 0, tracks: {}, chords: [], sig: sig || '4/4', page: pn, sys: si }; ms.push(M); if (fwd) M.fwd = true; fwd = false; if (b.back) M.back = 2;
          const mid = (x0 + Math.min(b.x0, X1)) / 2, br = brackets.find(r => r.x0 < mid && r.x1 > mid - .2 * (mid - x0)); if (br) { M.end = br.n; if (br.x1 > X1 - 2 * sp && b.x0 > X1 - 2 * sp && !b.back) volta = br.n; }
          for (const g of R.pick(k => k === 'segno' || k === 'coda')) if (g.cx > x0 - sp && g.cx < b.x0 + .5 * sp && g.cy < top && above(g.cy)) M[g.k] = true;
          marks(/\bd\.?\s?c\b/i, 'dacapo', M, x0, b.x0 + 2 * sp); marks(/\bd\.?\s?s\b/i, 'dalsegno', M, x0, b.x0 + 2 * sp); marks(/^fine\.?$/i, 'fine', M, x0, b.x0 + 2 * sp); marks(/^to coda/i, 'tocoda', M, x0, b.x0 + 2 * sp);
          // Zeiten
          const st = e => sts.indexOf(e.st), wholes = ev.filter(e => e.whole && !ev.some(o => o !== e && o.st === e.st && !(o.whole && o.rest))), play = ev.filter(e => !wholes.includes(e)); play.forEach(e => { e.x = e.px / sp; e.stx = e.st; });
          const evs = play.map(e => ({ e, st: st(e), dir: e.dir, x: e.x, base: e.base, cx: e.rest ? e.rest.cx : sum(e.hs.map(h => h.cx)) / e.hs.length })), tup = [];
          const group = new Map(); evs.forEach(v => v.e.bs.forEach(b => { if (!group.has(b)) group.set(b, new Set()); group.get(b).add(v); })); const sets = []; for (const g of group.values()) { const hit = sets.filter(s => [...g].some(v => s.has(v))); const u = new Set([...g, ...hit.flatMap(s => [...s])]); hit.forEach(s => sets.splice(sets.indexOf(s), 1)); sets.push(u); }
          const beamed = sets.map(s => [...s].sort(by(v => v.x)));
          const loneDigits = R.pick(k => /^[td]\d/.test(k)).filter(g => !P.shapes[g.i].glyph && distOut(g)).map(g => ({ t: g.k[1], i: [g.i], y: g.y1 }));
          for (const w of [...T.words, ...loneDigits]) {
            const u = w.t.replace(/[\ue880-\ue889]/g, c => c.charCodeAt(0) - 0xe880), nn = /^\d{1,2}$/.test(u) ? +u : 0; if (!RATIO[nn]) continue; const g0 = w.i.map(i => P.shapes[i]).filter(Boolean), cx = g0.length ? (Math.min(...g0.map(g => g.x0)) + Math.max(...g0.map(g => g.x1))) / 2 : (w.x0 + w.x1) / 2, cy = g0.length ? (g0[0].y0 + g0[0].y1) / 2 : w.y; if (cx < x0 || cx > b.x0 || cy < top - 12 * sp || cy > bottom + 12 * sp) continue;
            let pickd = null; for (let i = 0; i < sts.length; i++) for (const dir of [0, 1, 2]) {
              const l = evs.filter(v => v.st === i && (!dir || v.dir === dir || !v.dir)).sort(by(v => v.x)); if (l.some((v, k) => k && v.x - l[k - 1].x < .55)) continue;
              for (let p = 0; p < l.length; p++) for (let q = p + 1; q < l.length && q < p + 2 * nn; q++) {
                const r = l.slice(p, q + 1), tot = sum(r.map(v => v.base)), unit = tot / nn; if (![30, 60, 120, 240, 480, 960].includes(unit) || !r.every(v => v.base <= 2 * unit + 1) ) continue; const c = (Math.min(...r.map(v => v.e.rest ? v.e.rest.x0 : v.e.hs[0].x0)) + Math.max(...r.map(v => v.e.rest ? v.e.rest.x1 : v.e.hs[0].x1))) / 2, off = Math.abs(c - cx) / sp; if (off > 2.2) continue;
                const ys = r.flatMap(v => [v.e.tip ?? v.e.hs[0]?.cy ?? v.e.rest.cy, ...v.e.hs.map(h => h.cy)]), dy = Math.max(0, Math.min(...ys) - cy, cy - Math.max(...ys)) / sp; if (dy > 6) continue;
                const whole = beamed.some(s => s.length === r.length && r.every(v => s.includes(v))), cost = off + dy * .3 - (whole ? 1.5 : 0) + (r.length === nn ? 0 : .3); if (!pickd || cost < pickd.cost) pickd = { cost, e: r, n: nn, pen: 0, sure: true, set: 'm' };
              }
            }
            if (pickd && !tup.some(t => t.e[0] === pickd.e[0] && t.e.length === pickd.e.length)) tup.push(pickd);
          }
          // Triolen ohne Ziffer sind möglich, kosten aber etwas
          for (const s of beamed) for (const k of [3, 6]) if (s.length % k === 0 && s.length && new Set(s.map(v => v.st)).size === 1) for (let i = 0; i < s.length; i += k) { const r = s.slice(i, i + k); if (r.every(v => v.base === r[0].base) && !tup.some(t => t.e.some(v => r.includes(v)))) tup.push({ e: r, n: k, pen: .12, set: 's' + r[0].st }); }
          const loose = ms.length === 1 || b.back || a.fwd || !!br || b === seg.at(-1)[1] && pn === pages.length - 1 && si === L.systems.length - 1 || !!ms.at(-2)?.short, res = evs.length ? rhythm(evs, full, tup, loose) : { cost: 0, len: full, time: new Map() };
          if (res.len < full - EPS) M.short = true; if (res.cost > 1.1 || (Math.abs(res.len - full) > EPS && !loose)) M.doubt = true; M.cost = res.cost; M.max = Math.round(res.len); if (ms.length > 1 && M.max < full && (loose || !M.doubt)) M.implicit = true;
          if (KL.DEBUG) M.dbg = { evs: evs.map(v => [v.st, v.dir, +v.x.toFixed(1), v.base / 8, v.e.d ?? 0, v.d / 8, Math.round(res.time.get(v) / 8), v.e.rest?.k ?? v.e.hs.map(h => h.pos).join()].join(' ')), ks, key, cost: res.cost, wholes: wholes.length };
          // Tonhöhen
          const acc = R.pick(k => k in ALT).filter(g => sts.includes(g.st) && inB(g) && !g.small && !sigG.has(g)), own = new Map(), ns = evs.flatMap(v => v.e.hs.map(h => ({ v, h })));
          for (const g of acc) { const y = g.k === 'b' || g.k === 'bb' ? g.y1 - .72 * sp : g.cy, c = ns.filter(({ h }) => near(h.cy, y, .42 * sp) && h.x0 > g.cx && h.x0 - g.x1 < 5.5 * sp).sort(by(n => n.h.x0))[0]; if (c && (heads(g) || g.x1 > xe - 6 * sp)) if (!own.has(c.h) || own.get(c.h).x0 < g.x0) own.set(c.h, g); }
          const state = new Map(), done = [];
          for (const { v, h } of ns.sort((p, q) => res.time.get(p.v) - res.time.get(q.v) || own.has(q.h) - own.has(p.h))) {
            const i = sts.indexOf(h.st), c = clefAt(i, h.cx), p = c.base + h.pos, l = LET[(p % 7 + 7) % 7], oct = Math.floor(p / 7), kk = i + ':' + p, g = own.get(h), K = own2?.[i] ?? key; let al = g ? ALT[g.k] : state.get(kk) ?? (K > 0 ? 'fcgdaeb'.indexOf(l) < K ? 1 : 0 : 'beadgcf'.indexOf(l) < -K ? -1 : 0);
            const on = res.time.get(v); if (g) state.set(kk, al); const o8 = sum(ott.filter(o => o.st === h.st && h.cx > o.x0 && h.cx < o.x1).map(o => o.by)) + c.sh;
            const x = { n: [0, Math.round(on), Math.max(1, Math.round(v.d)), 0, v.dir || 1, 0], h, p, l, oct, al, g: !!g, o8, i, end: on + v.d, on }; done.push(x); (M.tracks[idOf[off + i]] ||= []).push(x);
          }
          // Steht die neue Vorzeichnung schon vor dem Taktstrich, gilt sie ab dem nächsten Takt
          const tail = sts.map((s, i) => { const xs = Math.max(x0, ...hsAll.filter(h => h.x0 < b.x0).map(h => h.x1)) + .3 * sp, run = R.pick(k => k in ALT).filter(g => g.st === s && !g.small && g.x0 > xs && g.x1 < b.x0 && b.l.length).sort(by(g => g.x0)); return run.length ? readKey(s, i, run, xs, false) : null; });
          if (tail.every(k => k !== null && k === tail[0])) key = tail[0];
          // Haltebögen
          const place = x => { const s = [0, 2, 4, 5, 7, 9, 11][LET.indexOf(x.l)]; x.n[0] = Math.min(108, Math.max(21, s + x.al + (x.oct + 1) * 12 + x.o8)); x.n[3] = x.l + (x.al > 0 ? '#'.repeat(x.al) : 'b'.repeat(-x.al)) + (x.oct + x.o8 / 12); };
          const nxt = []; done.forEach(x => { x.from = null; });
          const tie = (A, B, over) => { if (over && !B.g) { const lead = B.al; B.al = A.al; if (lead !== A.al) done.filter(z => z !== B && z.i === B.i && z.p === B.p && z.on > B.on && !z.g && !z.stop && z.al !== A.al).forEach(z => { z.keep = true; }); } A.start = true; B.stop = true; };
          for (const t of ties) { const B = done.find(x => x.i + off === t.st && x.p === t.x.p && x.on < EPS && !x.stop); if (B) tie(t.x, B, true); }
          for (const c of R.curves) {
            const Ls = done.filter(x => c.x0 > x.h.cx - .25 * sp && c.x0 < x.h.x1 + 1.5 * sp && near(c.y0, x.h.cy, 1.35 * sp)); if (!Ls.length) continue;
            let best = null; for (const A of Ls) for (const B of done) if (B !== A && B.i === A.i && B.p === A.p && near(B.on, A.end, EPS + 1) && c.x1 < B.h.cx + .25 * sp && c.x1 > B.h.x0 - 1.5 * sp && near(c.y1, B.h.cy, 1.35 * sp)) { const d = Math.abs(c.y0 - A.h.cy) + Math.abs(c.y1 - B.h.cy) + Math.abs(c.x0 - A.h.x1) * .3; if (!best || d < best.d) best = { d, A, B }; }
            if (best) { tie(best.A, best.B); continue; }
            if (c.x1 > b.x0 - .5 * sp) for (const A of Ls.filter(A => near(A.end, res.len, EPS + 1))) { const last = c.x1 > X1 - 2.5 * sp && b.x0 > X1 - 3 * sp; if (last) { if (near(c.y0, c.y1, 2 * sp)) nxt.push({ x: A, st: A.i + off }); } else { const h2 = hsAll.find(h => h.st === A.h.st && h.pos === A.h.pos && h.x0 > b.x0 && c.x1 < h.cx + .25 * sp && c.x1 > h.x0 - 1.5 * sp && near(c.y1, h.cy, 1.35 * sp)); if (h2) nxt.push({ x: A, st: A.i + off }); } }
          }
          ties = nxt; done.forEach(place);
          // Akkordsymbole
          for (const w of T.words) if (above(w.y) && w.x0 > x0 - 2 * sp && w.x0 < b.x0 - sp && /^[A-H](#|b|♯|♭)?(m|min|maj|dim|aug|sus|add|M)*\d{0,2}(maj7|sus[24]?|b5|#5)?(\/[A-H](#|b|♯|♭)?)?$/.test(w.t) && w.s > 1.2 * sp) { const e = [...evs].sort(by(v => Math.abs((v.e.px) - w.x0)))[0]; if (e || wholes.length) { chordHits++; M.chords.push([e && Math.abs(e.e.px - w.x0) < 4 * sp ? Math.round(res.time.get(e)) : 0, w.t.replace('♯', '#').replace('♭', 'b').slice(0, 14), 0]); } }
        }
        sts.forEach((s, i) => { if (clefs[i].length) clef[off + i] = clefs[i].at(-1); });
      }
    });
    if (chordHits < 3) ms.forEach(m => { m.chords = []; }); ms.forEach(m => { for (const l of Object.values(m.tracks)) l.sort((a, b) => a.n[1] - b.n[1]); });
    return { ms, labels, title: meta.title, by: meta.by, tempo, key: firstKey ?? 0 };
  };
  Object.assign(globalThis.KL ??= {}, { omr: { score, layout, solve } });
})();
