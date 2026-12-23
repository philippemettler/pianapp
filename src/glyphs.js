// Erkennt Notenzeichen an ihrer Form. Vergleichsbilder aus freien Notenschriften stehen in glyphdata.js (erzeugt mit tools/glyphs.js).
// raster(Linienzüge, Umriss) -> 16x16 Bits; classify(Form, Notenlinienabstand) -> {k:Klasse, small, d:Abweichung} oder null
(() => {
  const S = 16, SUB = 3;
  const raster = (cs, b) => { // Nonzero-Füllung, pro Feld 3x3 Messpunkte
    const w = b.x1 - b.x0 || 1e-6, h = b.y1 - b.y0 || 1e-6, n = S * SUB, cnt = new Uint8Array(S * S), out = new Uint8Array(S * S);
    for (let r = 0; r < n; r++) {
      const y = b.y0 + (r + .5) / n * h, xs = [];
      for (const c of cs) for (let i = 0, L = c.length; i < L; i += 2) { const x0 = c[i], y0 = c[i + 1], j = (i + 2) % L, x1 = c[j], y1 = c[j + 1]; if ((y0 <= y) !== (y1 <= y)) xs.push([((x0 + (y - y0) / (y1 - y0) * (x1 - x0)) - b.x0) / w * n, y1 > y0 ? 1 : -1]); }
      xs.sort((a, b) => a[0] - b[0]); let wind = 0;
      for (let i = 0; i < xs.length - 1; i++) { wind += xs[i][1]; if (wind) for (let q = Math.max(0, Math.ceil(xs[i][0] - .5)); q < n && q + .5 < xs[i + 1][0]; q++) cnt[(r / SUB | 0) * S + (q / SUB | 0)]++; }
    }
    for (let i = 0; i < cnt.length; i++) out[i] = cnt[i] >= 5 ? 1 : 0;
    return out;
  };
  const pack = bits => { let s = ''; for (let i = 0; i < bits.length; i += 8) s += String.fromCharCode(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0)); return btoa(s); };
  const unpack = s => { const o = new Uint8Array(S * S); [...atob(s)].forEach((c, i) => { for (let k = 0; k < 8; k++) o[i * 8 + k] = c.charCodeAt(0) >> 7 - k & 1; }); return o; };
  let T = null; const load = () => T ??= KL.GLYPHS.split(' ').map(x => { const [k, w, h, b] = x.split(':'); return { k, w: +w, h: +h, b: unpack(b) }; });
  const classify = (sh, sp, skip) => {
    const w = (sh.x1 - sh.x0) / sp, h = (sh.y1 - sh.y0) / sp; if (w < .15 || h < .1 || w > 6 || h > 11) return null;
    const bits = raster(sh.c, sh), best = {};
    for (const t of skip ?? load()) {
      const a = Math.abs(Math.log(w / h * t.h / t.w)); if (a > .55) continue; const r = Math.sqrt(w * h / (t.w * t.h)); if (r < .45 || r > 1.45) continue;
      let d = 0; for (let i = 0; i < bits.length; i++) d += bits[i] ^ t.b[i]; d = d / bits.length + a * .25 + (r > .87 ? Math.max(0, Math.abs(Math.log(r)) - .08) * .35 : r < .55 ? .1 : .03);
      if (!(best[t.k]?.d <= d)) best[t.k] = { k: t.k, d, small: r < .84, r };
    }
    const l = Object.values(best).sort((p, q) => p.d - q.d); if (!l.length || l[0].d > .26) return null;
    return { ...l[0], next: l[1]?.k, gap: (l[1]?.d ?? 1) - l[0].d };
  };
  Object.assign(globalThis.KL ??= {}, { glyph: { raster, pack, unpack, classify, load } });
})();
