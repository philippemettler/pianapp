// Kreisnoten lesen: Blätter für Anfänger, auf denen die Töne nur als Kreise auf fünf Linien liegen, ohne Schlüssel und Notenwerte.
// Rechnet mit reinen Bildpunkten auf dem Gerät und braucht keinen Notenleser. Ablauf: Linien suchen, jede Zeile geradeziehen, darin Taktstriche und Kreise finden.
(() => {
 const make = () => {
  const S = 32, TOP = 6, LOW = -2, RH = (TOP - LOW) * S + 1; // geradegezogene Zeile: 32 Punkte pro Linienabstand, zwei Hilfslinien Platz oben und unten
  const med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
  const row = v => Math.round((TOP - v) * S), ANG = Array.from({ length: 32 }, (_, i) => [Math.cos(i * Math.PI / 16), Math.sin(i * Math.PI / 16)]);

  // Ausgleichskurve y = a + b·u + c·u², u = (x - m) / w; Ausreisser fallen weg
  const fit = (pts, m, w) => {
    let use = pts, f = null;
    for (let k = 0; k < 3; k++) {
      const n = use.length > 7 ? 3 : 2, M = Array.from({ length: n }, () => new Float64Array(n + 1));
      for (const [x, y] of use) { const u = (x - m) / w, p = [1, u, u * u]; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += p[i] * p[j]; M[i][n] += p[i] * y; } }
      for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-9) return f; for (let j = 0; j < n; j++) if (j !== i) { const q = M[j][i] / M[i][i]; for (let l = i; l <= n; l++) M[j][l] -= q * M[i][l]; } }
      const c = M.map((r, i) => r[n] / r[i]), g = x => { const u = (x - m) / w; return c[0] + c[1] * u + (c[2] || 0) * u * u; }; f = g;
      const next = pts.filter(([x, y]) => Math.abs(g(x) - y) < 2.5); if (next.length < 5 || next.length === use.length) break; use = next;
    }
    return f;
  };

  // Dünne dunkle Striche, die über weite Strecken fast waagrecht laufen
  const lines = (g, W, H, tilt, k = Math.max(3, Math.round(W / 220))) => {
    const sw = Math.max(8, Math.round(W / 60)), n = Math.floor(W / sw), peaks = [], act = [], out = [], d = new Float32Array(H);
    for (let j = 0; j < n; j++) {
      const p = [], sh = Array.from({ length: sw }, (_, i) => Math.round((i - sw / 2) * tilt)); d.fill(0);
      for (let y = k + 3; y < H - k - 3; y++) { let s = 0; for (let x = j * sw; x < (j + 1) * sw; x++) { const i = (y + sh[x - j * sw]) * W + x, a = g[i - k * W], b = g[i + k * W], e = (a < b ? a : b) - g[i]; if (e > 0) s += e / (40 + (a > b ? a : b)); } d[y] = s / sw; }
      for (let y = k + 1; y < H - k - 1; y++) if (d[y] > .07 && d[y] >= d[y - 1] && d[y] > d[y + 1]) { const q = d[y - 1] + d[y] + d[y + 1]; p.push(y + (d[y + 1] - d[y - 1]) / q); }
      peaks.push(p);
    }
    for (let j = 0; j < n; j++) {
      const x = (j + .5) * sw, free = new Set(peaks[j]), pairs = [];
      for (const c of act) { if (c.end) continue; const l = c.p.at(-1); if (x - l[0] > 6.5 * sw) { c.end = true; continue; } const a = c.p[Math.max(0, c.p.length - 9)], sl = c.p.length > 3 ? (l[1] - a[1]) / (l[0] - a[0]) : tilt, y0 = l[1] + sl * (x - l[0]), tol = c.p.length > 3 ? 3 + (x - l[0]) * .02 : (x - l[0]) * .06 + 1.5; for (const y of peaks[j]) if (Math.abs(y - y0) < tol) pairs.push([Math.abs(y - y0) - Math.min(c.p.length, 20) * .1, c, y]); }
      const used = new Set(); for (const [, c, y] of pairs.sort((a, b) => a[0] - b[0])) if (free.has(y) && !used.has(c)) { free.delete(y); used.add(c); c.p.push([x, y]); }
      for (const y of free) act.push({ p: [[x, y]] });
    }
    for (const c of act) { const a = c.p[0][0], b = c.p.at(-1)[0]; if (b - a < W * .2 || c.p.length < (b - a) / sw * .45) continue; const f = fit(c.p, (a + b) / 2, (b - a) / 2 || 1); if (f) out.push({ a: a - sw / 2, b: b + sw / 2, f, n: c.p.length }); }
    return out;
  };

  // Fünf Linien mit gleichem Abstand
  const staves = (ls, W, min = W * .008, max = W * .1) => {
    const cand = [];
    for (const t of ls) for (const u of ls) {
      const a = Math.max(t.a, u.a), b = Math.min(t.b, u.b); if (u === t || b - a < W * .2) continue; const m = (a + b) / 2, s = u.f(m) - t.f(m); if (s < min || s > max) continue;
      const set = [t, u]; let bad = 0;
      for (let k = 2; k < 5; k++) { const prev = set.at(-1), want = prev.f(m) + (prev.f(m) - set[0].f(m)) / (k - 1); let best = null; for (const v of ls) if (!set.includes(v) && v.a < m && v.b > m) { const e = Math.abs(v.f(m) - want) / s; if (e < .22 && (!best || e < best[0])) best = [e, v]; } if (!best) break; bad += best[0]; set.push(best[1]); }
      if (set.length < 5) continue; const as = set.map(l => l.a), bs = set.map(l => l.b), x0 = med(as), x1 = med(bs); if (x1 - x0 < W * .2 || x1 - x0 < s * 6) continue;
      if ([x0, x1].some(x => { const y = set.map(l => l.f(x)), h = (y[4] - y[0]) / 4; return h < s * .6 || h > s * 1.6 || y.some((v, i) => Math.abs(v - y[0] - i * h) > h * .3); })) continue;
      cand.push({ set, x0, x1, s, q: set.reduce((n, l) => n + l.n, 0) / (1 + bad) });
    }
    const used = new Set(), out = []; for (const c of cand.sort((a, b) => b.q - a.q)) if (!c.set.some(l => used.has(l))) { c.set.forEach(l => used.add(l)); out.push(c); }
    return out.sort((a, b) => a.set[2].f((a.x0 + a.x1) / 2) - b.set[2].f((b.x0 + b.x1) / 2));
  };

  // Zeile geradeziehen; jede Farbe im Verhältnis zum Papier daneben, damit Schatten und Lampenlicht nicht stören
  const flatten = ({ data }, W, H, st) => {
    const s = (st.set[4].f((st.x0 + st.x1) / 2) - st.set[0].f((st.x0 + st.x1) / 2)) / 4, a = Math.max(0, st.x0 - s), b = Math.min(W - 1, st.x1 + s), w = Math.max(2, Math.round((b - a) / s * S)), at = (x, v) => { const y0 = st.set[4].f(x), y4 = st.set[0].f(x); if (v <= 0 || v >= 4) return v <= 0 ? y0 - v * (y0 - y4) / 4 : y4 - (v - 4) * (y0 - y4) / 4; const i = Math.min(3, Math.floor(v)), p = st.set[4 - i].f(x), q = st.set[3 - i].f(x); return p + (q - p) * (v - i); };
    const ch = [0, 1, 2].map(() => new Float32Array(w * RH)), X = u => a + (b - a) * u / (w - 1);
    for (let u = 0; u < w; u++) { const x = X(u), xi = Math.min(W - 2, Math.floor(x)), fx = x - xi; for (let r = 0; r < RH; r++) { const y = Math.max(0, Math.min(H - 1.01, at(x, TOP - r / S))), yi = Math.floor(y), fy = y - yi, i = (yi * W + xi) * 4; for (let c = 0; c < 3; c++) ch[c][r * w + u] = (data[i + c] * (1 - fx) + data[i + 4 + c] * fx) * (1 - fy) + (data[i + W * 4 + c] * (1 - fx) + data[i + W * 4 + 4 + c] * fx) * fy; } }
    const T = S * 3, nt = Math.max(1, Math.round(w / T));
    for (const c of ch) { const p = Array.from({ length: nt }, (_, t) => { const l = []; for (let r = row(4); r < row(0); r += 3) for (let u = Math.max(0, Math.floor((t - .5) * w / nt)); u < Math.min(w, (t + 1.5) * w / nt); u += 3) l.push(c[r * w + u]); l.sort((a, b) => a - b); return Math.max(20, l[Math.floor(l.length * .8)]); }); for (let u = 0; u < w; u++) { const t = Math.max(0, Math.min(nt - 1, u / w * nt - .5)), i = Math.min(nt - 1, Math.floor(t)), j = Math.min(nt - 1, i + 1), k = p[i] + (p[j] - p[i]) * (t - i); for (let r = 0; r < RH; r++) c[r * w + u] = Math.min(1.25, c[r * w + u] / k); } }
    return { w, s, X, at, ch };
  };

  // Taktstriche: durchgehend dunkel von der untersten bis zur obersten Linie, auch leicht schräg
  const barlines = (g, w) => {
    const sc = new Float32Array(w), top = row(4), bot = row(0), out = [];
    for (let u = 8; u < w - 8; u++) for (let t = -20; t <= 20; t += 2) {
      let hit = 0, n = 0; for (let r = top + 3; r < bot - 2; r += 2) { const x = Math.round(u + t * ((r - top) / (bot - top) - .5)); if (x < 8 || x >= w - 8) continue; n++; const i = r * w + x, v = Math.min(g[i - 1], g[i], g[i + 1]); if (Math.max(g[i - 6], g[i - 7]) - v > .13 && Math.max(g[i + 6], g[i + 7]) - v > .13) hit++; }
      if (n && hit / n > sc[u]) sc[u] = hit / n;
    }
    for (let u = 8; u < w - 8; u++) if (sc[u] > .72 && (!out.length || u - out.at(-1).u > S * .6)) out.push({ u, v: sc[u] }); else if (sc[u] > .72 && sc[u] > out.at(-1).v) out[out.length - 1] = { u, v: sc[u] };
    return out.map(x => x.u);
  };

  // Wie liegt das Blatt? Ergebnis: Vierteldrehungen im Uhrzeigersinn, bis es aufrecht steht.
  // Quer oder nicht zeigen die Notenlinien; wo oben ist, zeigt der Schlüssel, denn am Zeilenanfang steht mehr als am Ende.
  const turn = ({ data, width, height }) => {
    const F = Math.max(1, Math.max(width, height) / 1600), w = Math.floor(width / F), h = Math.floor(height / F), g = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let b = Math.floor(y * F); b < (y + 1) * F && b < height; b++) for (let a = Math.floor(x * F); a < (x + 1) * F && a < width; a++) { const i = (b * width + a) * 4; s += data[i] * .3 + data[i + 1] * .59 + data[i + 2] * .11; n++; } g[y * w + x] = s / n; }
    const q = new Float32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) q[x * h + h - 1 - y] = g[y * w + x]; // im Uhrzeigersinn gedreht
    const look = (g, W, H) => [0, .05, -.05].flatMap(t => [3, 5].map(k => { const l = staves(lines(g, W, H, t, k), W, 5); return { g, W, H, l, n: l.reduce((a, x) => a + (x.x1 - x.x0) / W, 0) }; })).sort((a, b) => b.n - a.n)[0];
    const a = look(g, w, h), b = look(q, h, w), best = b.n > a.n * 1.3 ? b : a; if (!best.l.length) return { turn: 0, box: null };
    let up = 0; for (const st of best.l) {
      const ink = (from, d) => { let s = 0; for (let u = 2; u < st.s * 3.2; u++) { const x = Math.round(from + d * u); if (x < 0 || x >= best.W) continue; const y0 = st.set[0].f(x), y4 = st.set[4].f(x), sp = (y4 - y0) / 4, at = y => best.g[Math.max(0, Math.min(best.H - 1, Math.round(y))) * best.W + x], paper = Math.max(at(y0 + sp * .5), at(y0 + sp * 1.5), at(y0 + sp * 2.5), at(y0 + sp * 3.5), 30); for (let i = 0; i < 4; i++) for (const f of [.3, .4, .5, .6, .7]) if (at(y0 + sp * (i + f)) < paper * .7) s++; } return s; };
      const l = ink(st.x0, 1), r = ink(st.x1, -1); if (Math.max(l, r) > st.s * 3.2 * 20 * .1) up += Math.sign(l - r) * (Math.abs(l - r) > .25 * Math.max(l, r) ? 1 : .3);
    }
    // Steht das Blatt schon, braucht es für „auf dem Kopf“ deutliche Zeichen: Kreisnoten haben gar keinen Schlüssel
    const flip = best === b ? up < 0 : up < -.5 * best.l.length;
    // Ausschnitt mit allen Zeilen, etwas Rand für Hilfslinien, Fingersätze und Text
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0; for (const st of best.l) { const m = st.s; for (const x of [st.x0, st.x1]) { x0 = Math.min(x0, (x - 4 * m) / best.W); x1 = Math.max(x1, (x + 4 * m) / best.W); y0 = Math.min(y0, (st.set[0].f(x) - 6 * m) / best.H); y1 = Math.max(y1, (st.set[4].f(x) + 6 * m) / best.H); } }
    const c = v => Math.max(0, Math.min(1, v)), box = [c(x0), c(y0), c(x1), c(y1)];
    return { turn: (best === b ? 1 : 0) + (flip ? 2 : 0), box: flip ? [1 - box[2], 1 - box[3], 1 - box[0], 1 - box[1]] : box };
  };

  const noLines = (g, w) => { const o = g.slice(); for (let v = LOW + 1; v < TOP; v++) for (let u = 0; u < w; u++) { const r = row(v), a = g[(r - 5) * w + u], b = g[(r + 5) * w + u]; for (let k = -4; k <= 4; k++) { const i = (r + k) * w + u, m = a + (b - a) * (k + 5) / 10; if (g[i] < m) o[i] = m; } } return o; };
  const blur = (g, w) => { let a = g; for (let k = 0; k < 2; k++) { const b = a.slice(); for (let r = 1; r < RH - 1; r++) for (let u = 1; u < w - 1; u++) { const i = r * w + u; b[i] = (a[i - w - 1] + a[i - w + 1] + a[i + w - 1] + a[i + w + 1] + 2 * (a[i - 1] + a[i + 1] + a[i - w] + a[i + w]) + 4 * a[i]) / 16; } a = b; } return a; };
  // Wie weit herum ist es aussen heller als innen? 1 heisst: ringsum
  const ring = (g, w, u, r, q) => { let s = 0; for (const [c, d] of ANG) { const a = Math.round(r + d * (q - 3)) * w + Math.round(u + c * (q - 3)), b = Math.round(r + d * (q + 3)) * w + Math.round(u + c * (q + 3)), e = (g[b] - g[a]) / .13; s += e > 1 ? 1 : e > 0 ? e : e < -1 ? -.5 : e / 2; } return s / 32; };
  // Kreise liegen auf einer Linie oder dazwischen: nur dort suchen, mit etwas Spielraum
  const spots = (g, w, a, b, q0, q1, min) => {
    const l = [], few = [0, 4, 8, 12, 16, 20, 24, 28];
    for (let st = -2; st <= 10; st++) for (let o = -5; o <= 5; o += 2) { const r = row(st / 2) + o; for (let u = Math.max(Math.round(a), q1 + 4); u < Math.min(b, w - q1 - 4); u += 2) {
      let best = 0, q = 0; for (let k = q0; k <= q1; k += 2) { let t = 0; for (const i of few) { const [c, d] = ANG[i]; if (g[Math.round(r + d * (k + 3)) * w + Math.round(u + c * (k + 3))] - g[Math.round(r + d * (k - 3)) * w + Math.round(u + c * (k - 3))] > .03) t++; } if (t < 4) continue; const s = ring(g, w, u, r, k); if (s > best) { best = s; q = k; } }
      if (best > min) l.push({ u, r, q, v: best });
    } }
    return l;
  };
  // Mittlere Helligkeit am Rand eines Kreises
  const rim = (g, w, c, q) => { let s = 0, n = 0; for (const k of [.72, .82, .92]) for (const [x, y] of ANG) { s += g[Math.round(c.r + y * q * k) * w + Math.round(c.u + x * q * k)]; n++; } return 1 - s / n; };
  const pick = l => { const out = []; for (const c of l.sort((a, b) => b.v - a.v)) if (!out.some(o => Math.hypot(o.u - c.u, o.r - c.r) < (o.q + c.q) * .8)) out.push(c); return out; };

  // Hilfslinie: ragt links und rechts aus dem Kreis heraus
  const ledger = (g, w, c, r) => [-1, 1].every(d => { let n = 0; for (let k = 2; k < 7; k++) { const u = Math.round(c.u + d * (c.q + k)); let m = 1; for (let y = -4; y <= 4; y++) m = Math.min(m, g[(r + y) * w + u]); if (Math.min(g[(r - 8) * w + u], g[(r + 8) * w + u]) - m > .12) n++; } return n >= 3; });

  // Bild → Zeilen mit Kreisen. Punkte im Bild als Anteil von Breite und Höhe, damit die App sie über das Foto zeichnen kann
  const find = img => {
    const W = img.width, H = img.height, g = new Float32Array(W * H); for (let i = 0; i < g.length; i++) g[i] = img.data[i * 4] * .3 + img.data[i * 4 + 1] * .59 + img.data[i * 4 + 2] * .11;
    // Neigung des Blattes: die, bei der am meisten Notenlinien zusammenkommen
    const best = [0, .05, -.05, .1, -.1].map(t => { const l = staves(lines(g, W, H, t), W); return { l, n: l.reduce((a, x) => a + x.q, 0) }; }).sort((a, b) => b.n - a.n)[0].l;
    const st = best.map(x => {
      const f = flatten(img, W, H, x), { w, ch } = f, lum = ch[0].map((v, i) => v * .3 + ch[1][i] * .59 + ch[2][i] * .11), bars = barlines(lum, w);
      // Rot allein blendet Leuchtstift und roten Stift aus, das Dunkelste der drei Farben zeigt auch bunte Kreise
      const views = [ch[0], ch[0].map((v, i) => Math.min(v, ch[1][i], ch[2][i]))].map(c => blur(noLines(c, w), w)), flat = noLines(lum, w);
      const edge = (u, d) => { let n = 0; for (let k = 10; k < S * 1.2; k += 2) { let m = 0; for (let v = 0; v < 5; v++) { const c = Math.round(u + d * k); if (c < 0 || c >= w) continue; let lo = 1; for (let y = -4; y <= 4; y++) lo = Math.min(lo, lum[(row(v) + y) * w + c]); if (Math.min(lum[(row(v) - 8) * w + c], lum[(row(v) + 8) * w + c]) - lo > .12) m++; } if (m >= 3) n++; } return n < 5; }; // hinter dem Rand gehen die Linien nicht weiter
      const a = bars.length && (bars[0] < S * 2.5 || edge(bars[0], -1)) ? bars[0] : S * .7, b = bars.length && (bars.at(-1) > w - S * 2.5 || edge(bars.at(-1), 1)) ? bars.at(-1) : w - S * .7;
      return { ...f, bars, views, flat, a, b, first: pick(views.flatMap(v => spots(v, w, a, b, 12, 20, .7))) };
    });
    const all = st.flatMap(s => s.first), size = med(all.map(c => c.q)), full = med(st.flatMap(s => s.first.map(c => rim(s.views[1], s.w, c, size)))); if (!all.length) return { rows: [], circles: false };
    const rows = st.map(s => {
      const { w, ch, flat, X, at } = s, ok = pick(s.views.flatMap(v => spots(v, w, s.a, s.b, size - 2, size + 4, .5)).filter(c => c.u - s.a > c.q * .6 && s.b - c.u > c.q * .6 && rim(s.views[1], w, c, size) > full * .5))
        .filter(c => { const st = Math.round((TOP - c.r / S) * 2); return st >= 0 && st <= 8 || c.v > .8 && rim(s.views[1], w, c, size) > full * .75 && (st === -1 || st === 9 || ledger(ch[0], w, c, row(st / 2))); })
        .filter((c, _, l) => !l.some(o => o.v > c.v && Math.abs(o.u - c.u) < size * 1.6 && Math.abs(o.u - c.u) > size * .5)); // übereinander ist ein Zweiklang, halb überlappend Schrift
      const notes = ok.map(c => {
        let n = 0, m = 0, m2 = 0, col = 0, all = 0; const tint = [0, 0, 0], q = size;
        for (let y = -q; y <= q; y += 2) for (let x = -q; x <= q; x += 2) if (x * x + y * y < q * q * .5) { const v = flat[Math.round(c.r + y) * w + Math.round(c.u + x)]; n++; m += v; m2 += v * v; }
        for (const [cx, sy] of ANG) { let best = 0, t = null; for (let k = .7; k <= 1.4; k += .1) { const i = Math.round(c.r + sy * q * k) * w + Math.round(c.u + cx * q * k), p = [ch[0][i], ch[1][i], ch[2][i]], d = Math.max(...p) - Math.min(...p); if (d > best) { best = d; t = p; } } all++; if (best > .2) { col++; t.forEach((v, i) => { tint[i] += v; }); } }
        const hue = col / all > .7 ? Math.round(Math.atan2(Math.sqrt(3) * (tint[1] - tint[2]), 2 * tint[0] - tint[1] - tint[2]) * 180 / Math.PI) : null, v = TOP - c.r / S;
        return { u: c.u, v, x: X(c.u) / W, y: at(X(c.u), v) / H, mark: Math.sqrt(Math.max(0, m2 / n - (m / n) ** 2)), dark: m / n, hue, score: c.v, rim: rim(s.views[1], w, c, size) / full };
      }).sort((a, b) => a.u - b.u);
      // Hälse: gewöhnliche Noten haben neben dem Kopf einen langen Strich, Kreisnoten nicht
      let stems = 0; for (const c of ok) { let hit = false; for (const dir of [-1, 1]) for (let x = Math.round(c.u - size * 1.5); x <= c.u + size * 1.5 && !hit; x++) { let n = 0; for (let k = size + 4; k < S * 2.4; k += 2) { const r = Math.round(c.r + dir * k); if (r < 0 || r >= RH) { n = -99; break; } const i = r * w + x; if (Math.max(flat[i - 6] || 0, flat[i - 7] || 0) - Math.min(flat[i], flat[i + 1]) > .2) n++; } if (n > (S * 2.4 - size - 4) / 2 * .85 && !s.bars.some(b => Math.abs(b - x) < 8)) hit = true; } stems += hit; }
      const px = u => X(u) / W, ends = [s.a, s.b];
      return { notes, stems, s: s.s / W, bars: s.bars.map(px), edge: ends.map(u => [0, 4].map(v => [px(u), at(X(u), v) / H])) };
    }).filter(r => r.notes.length);
    const n = rows.reduce((a, r) => a + r.notes.length, 0), stems = rows.reduce((a, r) => a + r.stems, 0);
    return { rows, size: size / S, circles: n >= 3 && size > S * .4 && stems / n < .25 && rows.reduce((a, r) => a + r.notes.filter(x => x.score > .7).length, 0) / n > .6, n, stems };
  };

  // Notenzeilen und Taktstriche auf gewöhnlichen Blättern, für das Durchgehen Takt für Takt. Zeilen, die zusammen erklingen, bilden ein System.
  // Ergebnis in Anteilen des Bildes: [{ box: [x0, y0, x1, y1], bars: [x, …] }], bars enthält auch Anfang und Ende
  const systems = img => {
    const W = img.width, H = img.height, g = new Float32Array(W * H); for (let i = 0; i < g.length; i++) g[i] = img.data[i * 4] * .3 + img.data[i * 4 + 1] * .59 + img.data[i * 4 + 2] * .11;
    // Linienabstand: häufigste Summe aus schwarzem und weissem Stück entlang der Spalten, dunkel gemessen an der Umgebung
    const hist = new Float32Array(Math.round(W * .04) + 2), R = Math.round(W * .015);
    for (let x = 2; x < W; x += 5) { let sum = 0, n = 0, last = -1, on = false; for (let y = 0; y < H; y++) { sum += g[y * W + x]; n++; if (n > 2 * R) { sum -= g[(y - 2 * R) * W + x]; n--; } const c = y - R; if (c < R) continue; const b = g[c * W + x] < sum / n * .88; if (b && !on) { const d = c - last; if (last >= 0 && d < hist.length) hist[d]++; last = c; } on = b; } }
    let gap = 0; for (let d = Math.max(6, Math.round(W * .004)); d < hist.length - 1; d++) if (hist[d - 1] + hist[d] + hist[d + 1] > hist[gap - 1] + hist[gap] + hist[gap + 1] || !gap) gap = d;
    const mid = s => s.set[2].f((s.x0 + s.x1) / 2), K = Math.max(3, Math.round(gap * .35)), all = [0, .02, -.02, .04, -.04, .07, -.07].flatMap(t => [K, Math.round(gap * .55)].flatMap(k => staves(lines(g, W, H, t, k), W, gap * .72, gap * 1.35))), rows = [];
    for (const s of all.sort((a, b) => (b.x1 - b.x0) * b.q - (a.x1 - a.x0) * a.q)) if (!rows.some(r => Math.abs(mid(r) - mid(s)) < gap * 4)) rows.push(s);
    const size = med(rows.map(r => r.s)), st = rows.filter(r => r.s > size * .6 && r.s < size * 1.6).sort((a, b) => mid(a) - mid(b)).map(x => { const f = flatten(img, W, H, x), lum = f.ch[0].map((v, i) => v * .3 + f.ch[1][i] * .59 + f.ch[2][i] * .11); return { ...x, bars: barlines(lum, f.w).map(f.X) }; });
    // Einen Strich über die Zeile hinaus verfolgen: Taktstriche verbinden beide Zeilen eines Klaviersystems, Hälse enden vorher
    const trace = (x, y, d) => { let last = y, miss = 0; for (y += d; y > 2 && y < H - 2 && miss < gap * .5; y += d) { const r = Math.round(y) * W; let m = 1e9, at = x; for (let k = -2; k <= 2; k++) { const v = g[r + Math.round(x) + k]; if (v < m - 2 || v <= m && !k) { m = v; at = Math.round(x) + k; } } const side = Math.min(g[r + at - 6], g[r + at + 6]); if (side - m > side * .1) { last = y; miss = 0; x += Math.sign(at - Math.round(x)) * .5; } else miss++; } return last; };
    const cols = st.flatMap((s, i) => s.bars.map(x => { const top = s.set[0].f(x), low = s.set[4].f(x), a = trace(x, top, -1), b = trace(x, low, 1); return { i, x, a, b, up: top - a, down: b - low }; }));
    const long = cols.filter(c => Math.max(c.up, c.down) > gap * 3.5), sys = [];
    st.forEach((s, i) => {
      const l = long.filter(c => c.i === i), some = f => { const v = l.filter(c => c[f] > gap * 3.5); return v.length > 1 ? med(v.map(c => c[f])) : 0; }, m = (s.x0 + s.x1) / 2, h = s.set[4].f(m) - s.set[0].f(m);
      const wide = l.length > 1, a = s.set[0].f(m) - some('up'), b = s.set[4].f(m) + some('down'), xs = wide ? l : cols.filter(c => c.i === i && c.up < gap * .7 && c.down < gap * .7), o = sys.find(o => Math.min(o.b, b) - Math.max(o.a, a) > h * .5);
      if (o) { o.a = Math.min(o.a, a); o.b = Math.max(o.b, b); o.x0 = Math.min(o.x0, s.x0); o.x1 = Math.max(o.x1, s.x1); o.c.push(...xs); o.wide ||= wide; o.n++; } else sys.push({ a, b, x0: s.x0, x1: s.x1, c: [...xs], wide, n: 1 });
    });
    // Gibt es Klaviersysteme, gehören einzelne Zeilen einem anderen Instrument
    return sys.filter(o => o.wide || !sys.some(x => x.wide)).sort((p, q) => p.a - q.a).map(o => {
      const xs = []; for (const x of o.c.map(c => c.x).sort((p, q) => p - q)) { const l = xs.at(-1); if (l && x - l.at(-1) < gap * 1.5) l.push(x); else xs.push([x]); }
      const bars = xs.map(l => (l[0] + l.at(-1)) / 2); if (!bars.length || bars[0] - o.x0 > gap * 3) bars.unshift(o.x0); if (o.x1 - bars.at(-1) > gap * 3) bars.push(o.x1);
      return { y0: o.a / H, y1: o.b / H, bars: bars.map(x => Math.max(0, Math.min(1, x / W))), wide: o.wide };
    });
  };

  return { find, turn, systems };
 };

  // ---------- Kreise → Stück ----------
  const Q = 480, LET = 'cdefgab', SEMI = [0, 2, 4, 5, 7, 9, 11];
  const spread = a => a.length ? Math.max(...a) - Math.min(...a) : 0, med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
  // Zeilen aller Seiten mit den Annahmen, die sich in der App ändern lassen
  const sheet = pages => {
    // Kreuz im Kreis: Ein leerer Kreis ist gleichmässig hell. Unscharfe Fotos verwischen den Unterschied, deshalb richtet sich die Grenze nach dem Blatt
    const ms = pages.flatMap(p => p.rows.flatMap(r => r.notes.map(n => n.mark))).sort((a, b) => a - b), cut = Math.max(.045, Math.min(.09, Math.sqrt((ms[Math.floor(ms.length * .1)] || 0) * (ms[Math.floor(ms.length * .9)] || 0))));
    const rows = pages.flatMap((p, page) => p.rows.map(r => ({ page, s: r.s, edge: r.edge, bars: r.bars, notes: r.notes.map(n => ({ x: n.x, y: n.y, s: Math.round(n.v * 2), on: n.mark > cut, h: n.hue })) }))), all = rows.flatMap(r => r.notes), on = all.filter(n => n.on).length, hue = all.filter(n => n.h !== null);
    // Sind nur einzelne Töne farbig und alle gleich, meint die Farbe eine schwarze Taste; ein ganz buntes Blatt meint nur die Tonnamen
    const tint = hue.length && hue.length <= all.length / 2 && spread(hue.map(n => (n.h + 360 - hue[0].h + 180) % 360)) < 40 && new Set(hue.map(n => n.s)).size <= 2;
    for (const n of all) { if (tint && n.h !== null) n.c = 1; delete n.h; }
    const l = tint ? LET[(med(hue.map(n => n.s)) + 2) % 7] : ''; // unterste Linie im Violinschlüssel ist e
    return { clef: 'g', tint: tint ? 'fcg'.includes(l) ? 1 : -1 : 0, tinted: !!tint, empty: on && on < all.length ? 'hold' : 'play', mixed: on > 0 && on < all.length, rows };
  };
  const pitch = (k, n) => { const i = n.s + (k.clef === 'f' ? 18 : 30), a = n.a ?? (n.c ? k.tint : 0), l = i % 7, o = Math.floor(i / 7); return { m: SEMI[l] + 12 * (o + 1) + a, name: LET[l] + (a > 0 ? '#' : a < 0 ? 'b' : '') + o }; };
  // Jeder Kreis ist ein Viertel. Nebeneinander heisst nacheinander, genau übereinander heisst zusammen.
  const song = k => {
    const bars = [];
    for (const r of k.rows) {
      const cols = []; for (const n of [...r.notes].sort((a, b) => a.x - b.x)) { const c = cols.at(-1); if (c && n.x - c.x < r.s * .4) c.n.push(n); else cols.push({ x: n.x, n: [n] }); }
      const a = r.edge[0][0][0], b = r.edge[1][0][0], cut = [a, ...r.bars.filter(x => x > a + r.s && x < b - r.s), b];
      if (cut.length === 2 && cols.length > 6) { for (let i = 0; i < cols.length; i += 4) bars.push({ cols: cols.slice(i, i + 4) }); continue; } // ohne Taktstriche: Viervierteltakt
      for (let i = 0; i + 1 < cut.length; i++) bars.push({ a: cut[i], b: cut[i + 1], cols: cols.filter(c => (i === 0 || c.x >= cut[i]) && (i + 2 === cut.length || c.x < cut[i + 1])) });
    }
    const count = {}; for (const b of bars) if (b.cols.length) count[b.cols.length] = (count[b.cols.length] || 0) + 1;
    const beats = +Object.entries(count).sort((x, y) => y[1] - x[1] || y[0] - x[0])[0]?.[0] || 4, out = [], len = []; let t = 0, held = [];
    for (const b of bars) {
      const n = Math.max(beats, b.cols.length); let slot = b.cols.map((_, i) => i);
      if (b.a !== undefined && b.cols.length < beats) { const s = b.cols.map(c => Math.min(beats - 1, Math.max(0, Math.floor((c.x - b.a) / (b.b - b.a) * beats)))); if (s.every((v, i) => !i || v > s[i - 1])) slot = s; }
      b.cols.forEach((c, i) => {
        const at = t + slot[i] * Q, next = [];
        for (const x of c.n) {
          const p = pitch(k, x), prev = held.find(h => h[0] === p.m && h[1] + h[2] === at); if (next.some(h => h[0] === p.m)) continue;
          if (!x.on && k.empty === 'rest') continue; if (!x.on && k.empty === 'hold' && prev) { prev[2] += Q; next.push(prev); continue; }
          const e = [p.m, at, Q, p.name]; out.push(e); next.push(e);
        }
        held = next;
      });
      len.push([n * Q, n + '/4']); t += n * Q;
    }
    const only = (l, a) => { const x = out.filter(n => n[3][0] === l); return x.length && x.every(n => n[3].slice(1, -1) === a) && out.every(n => n[3][0] === l || n[3].length === 2); };
    return { midi: false, title: '', by: '', tempo: 80, key: only('b', 'b') ? -1 : only('f', '#') ? 1 : 0, bars: len, tracks: out.length ? [{ name: 'Kreisnoten', part: 0, n: out }] : [], chords: [] };
  };
  const piece = k => { const d = song(k); return d.tracks.length ? { ...KL.imports.finish(d), kreise: k } : null; };
  // Stelle auf dem Foto ↔ Tonstufe, aus den vier Ecken der Zeile
  const line = (r, x) => { const [[p, q], [u, v]] = r.edge, f = (x - p[0]) / (u[0] - p[0]); return [p[1] + (u[1] - p[1]) * f, q[1] + (v[1] - q[1]) * f]; };
  const yOf = (r, x, s) => { const [a, b] = line(r, x); return a + (b - a) * s / 8; };
  const stepAt = (r, x, y) => { const [a, b] = line(r, x); return Math.round((y - a) / (b - a) * 8); };

  // Im Hintergrund rechnen, damit die Seite nicht stehen bleibt
  const { find, turn, systems } = make(), scan = (img, f = 'find') => new Promise(ok => {
    const here = () => ok(({ turn, systems, find })[f](img)); let w, url; const end = () => { w?.terminate(); URL.revokeObjectURL(url); };
    try { url = URL.createObjectURL(new Blob([`const f=(${make})();onmessage=e=>postMessage(f.${f}(e.data))`], { type: 'text/javascript' })); w = new Worker(url); w.onmessage = e => { end(); ok(e.data); }; w.onerror = () => { end(); here(); }; w.postMessage(img); } catch { end(); here(); }
  });
  const pixels = async b => { const m = await createImageBitmap(b), c = document.createElement('canvas'); c.width = m.width; c.height = m.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(m, 0, 0); m.close(); const d = g.getImageData(0, 0, c.width, c.height); return { data: d.data, width: d.width, height: d.height }; };
  const upright = async b => scan(await pixels(b), 'turn');
  const layout = async b => scan(await pixels(b), 'systems');
  const read = async (blobs, say = () => {}) => {
    const out = []; for (const [i, b] of blobs.entries()) {
      say(blobs.length > 1 ? `Seite ${i + 1} von ${blobs.length} wird angesehen …` : 'Seite wird angesehen …');
      out.push(await scan(await pixels(b)));
    }
    return out;
  };
  KL.circles = { find, turn, systems, layout, upright, read, sheet, song, piece, pitch, yOf, stepAt };
})();
