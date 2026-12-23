// Zeichnungen aus einer PDF-Seite: Formen (Glyphen und gefüllte Flächen), gerade Striche und Buchstaben. Keine Browser-Abhängigkeiten.
// pages(pdfjs, bytes, onpage) -> [{w,h,shapes:[{x0,y0,x1,y1,c:[[x,y,…]],glyph,uni,key,curve}],lines:[[x1,y1,x2,y2,Dicke]],chars:[{x,y,s,w,u,i}],images}], y nach unten
(() => {
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  // Zeichenbefehle -> Linienzüge; Kurven werden zu kurzen Geraden
  const flat = data => {
    const out = []; let c = null, x = 0, y = 0, curve = false; const to = (a, b) => { c.push(x = a, y = b); };
    for (let i = 0; i < data.length;) switch (data[i++]) {
      case 0: c = [x = data[i++], y = data[i++]]; c.curved = 0; out.push(c); break;
      case 1: if (!c) out.push(c = [x, y]); to(data[i++], data[i++]); break;
      case 2: { const [a, b, d, e, f, g] = data.slice(i, i += 6), p = x, q = y; if (!c) out.push(c = [x, y]); c.curved = curve = true; for (let k = 1; k <= 6; k++) { const t = k / 6, u = 1 - t; to(u * u * u * p + 3 * u * u * t * a + 3 * u * t * t * d + t * t * t * f, u * u * u * q + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * g); } break; }
      case 3: { const [a, b, f, g] = data.slice(i, i += 4), p = x, q = y; if (!c) out.push(c = [x, y]); c.curved = curve = true; for (let k = 1; k <= 5; k++) { const t = k / 5, u = 1 - t; to(u * u * p + 2 * u * t * a + t * t * f, u * u * q + 2 * u * t * b + t * t * g); } break; }
      case 4: if (c) { c.closed = true; x = c[0]; y = c[1]; c = null; } break;
      default: return { c: [], curve };
    }
    return { c: out, curve };
  };
  const box = cs => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const c of cs) for (let i = 0; i < c.length; i += 2) { x0 = Math.min(x0, c[i]); x1 = Math.max(x1, c[i]); y0 = Math.min(y0, c[i + 1]); y1 = Math.max(y1, c[i + 1]); } return { x0, y0, x1, y1 }; };
  const at = (m, cs) => cs.map(c => { const o = new Array(c.length); for (let i = 0; i < c.length; i += 2) { o[i] = m[0] * c[i] + m[2] * c[i + 1] + m[4]; o[i + 1] = m[1] * c[i] + m[3] * c[i + 1] + m[5]; } o.curved = c.curved; o.closed = c.closed; return o; });
  // Eine Fläche kann mehrere Zeichen enthalten: was sich nicht umschliesst, wird getrennt
  const apart = cs => {
    if (cs.length < 2) return [cs]; const g = [];
    for (const c of cs.map(c => ({ c, b: box([c]) })).sort((a, b) => (b.b.x1 - b.b.x0) * (b.b.y1 - b.b.y0) - (a.b.x1 - a.b.x0) * (a.b.y1 - a.b.y0))) {
      const p = g.find(h => h.b.x0 <= c.b.x0 && h.b.x1 >= c.b.x1 && h.b.y0 <= c.b.y0 && h.b.y1 >= c.b.y1); if (p) p.c.push(c.c); else g.push({ b: c.b, c: [c.c] });
    }
    return g.map(h => h.c);
  };

  const page = (O, view, ops, font, path) => {
    const P = { w: view.width, h: view.height, shapes: [], lines: [], chars: [], images: 0 };
    let s = { m: view.transform, lw: 1, tm: [1, 0, 0, 1, 0, 0], x: 0, y: 0, lx: 0, ly: 0, cs: 0, ws: 0, hs: 1, lead: 0, rise: 0, fs: 1, dir: 1, font: null, mode: 0, fa: 1, sa: 1, fw: false, sw: false }; const stack = [];
    const white = a => { const c = a?.[0]; return typeof c === 'string' && /^#f[c-f]f[c-f]f[c-f]$/i.test(c); };
    const stroke = cs => { const m = s.m, lw = s.lw * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])); for (const c of at(m, cs)) { if (c.curved) { P.shapes.push({ ...box([c]), c: [c], curve: true, thin: true }); continue; } for (let i = 2; i < c.length; i += 2) P.lines.push([c[i - 2], c[i - 1], c[i], c[i + 1], lw]); if (c.closed && c.length > 4) P.lines.push([c.at(-2), c.at(-1), c[0], c[1], lw]); } };
    const fill = f => { for (const g of apart(at(s.m, f.c.filter(c => c.length >= 6)))) P.shapes.push({ ...box(g), c: g, curve: g.some(c => c.curved) }); };
    const move = (x, y) => { s.x = s.lx += x; s.y = s.ly += y; };
    const text = gs => {
      const f = s.font; if (!f || !gs || f.isType3Font) return; const wide = s.fs * (f.fontMatrix || [.001])[0], base = mul(mul(s.m, s.tm), [s.hs * s.dir, 0, 0, 1, s.x, s.y + s.rise]); let x = 0;
      for (const g of gs) {
        if (typeof g === 'number') { x -= g * s.fs / 1000; continue; } if (!g) continue;
        const M = mul(base, [s.fs, 0, 0, s.fs, x, 0]), size = Math.hypot(M[2], M[3]), k = f.loadedName + ':' + g.fontChar, adv = g.width * wide + ((g.isSpace ? s.ws : 0) + s.cs) * s.dir;
        if (s.mode !== 3 && s.fa > .05 && !s.fw) {
          const p = path(f, g.fontChar);
          if (p?.c.length) { const c = at(M, p.c); P.shapes.push({ ...box(c), c, curve: p.curve, glyph: true, uni: g.unicode, key: k + (M[0] < 0 ? '-' : '') + (Math.abs(M[1]) > 1e-3 * size ? 'r' : ''), size }); }
          P.chars.push({ x: M[4], y: M[5], s: size, w: adv * Math.hypot(base[0], base[1]), u: g.unicode || '', i: p?.c.length ? P.shapes.length - 1 : -1 });
        }
        x += adv;
      }
      s.x += x * s.hs * s.dir;
    };
    ops.fnArray.forEach((fn, i) => {
      const a = ops.argsArray[i];
      switch (fn) {
        case O.save: case O.beginGroup: stack.push({ ...s }); break;
        case O.restore: case O.endGroup: if (stack.length) s = stack.pop(); break;
        case O.paintFormXObjectBegin: stack.push({ ...s }); if (a[0]) s.m = mul(s.m, a[0]); break;
        case O.paintFormXObjectEnd: if (stack.length) s = stack.pop(); break;
        case O.transform: s.m = mul(s.m, a); break;
        case O.setLineWidth: s.lw = a[0]; break;
        case O.setGState: for (const [k, v] of a[0]) { if (k === 'LW') s.lw = v; else if (k === 'ca') s.fa = v; else if (k === 'CA') s.sa = v; else if (k === 'Font') { s.font = font(v[0]); s.fs = Math.abs(v[1]); s.dir = v[1] < 0 ? -1 : 1; } } break;
        case O.setFillRGBColor: s.fw = white(a); break;
        case O.setStrokeRGBColor: s.sw = white(a); break;
        case O.setFillTransparent: s.fw = true; break;
        case O.setStrokeTransparent: s.sw = true; break;
        case O.beginText: s.tm = [1, 0, 0, 1, 0, 0]; s.x = s.y = s.lx = s.ly = 0; break;
        case O.setCharSpacing: s.cs = a[0]; break; case O.setWordSpacing: s.ws = a[0]; break; case O.setHScale: s.hs = a[0] / 100; break;
        case O.setLeading: s.lead = -a[0]; break; case O.setTextRise: s.rise = a[0]; break; case O.setTextRenderingMode: s.mode = a[0]; break;
        case O.setFont: s.font = font(a[0]); s.fs = Math.abs(a[1]); s.dir = a[1] < 0 ? -1 : 1; break;
        case O.moveText: move(a[0], a[1]); break; case O.setLeadingMoveText: s.lead = a[1]; move(a[0], a[1]); break; case O.nextLine: move(0, s.lead); break;
        case O.setTextMatrix: s.tm = [...(a.length === 1 ? a[0] : a)]; s.x = s.y = s.lx = s.ly = 0; break;
        case O.showText: case O.showSpacedText: text(a[0]); break;
        case O.nextLineShowText: move(0, s.lead); text(a[0]); break;
        case O.nextLineSetSpacingShowText: s.ws = a[0]; s.cs = a[1]; move(0, s.lead); text(a[2]); break;
        case O.constructPath: {
          const op = a[0], d = a[1]?.[0]; if (!d || !d.length || typeof d === 'number') break; const f = flat(Array.from(d));
          if ([O.fill, O.eoFill, O.fillStroke, O.eoFillStroke, O.closeFillStroke, O.closeEOFillStroke].includes(op) && s.fa > .05 && !s.fw) fill(f);
          else if ([O.stroke, O.closeStroke, O.fillStroke, O.eoFillStroke].includes(op) && s.sa > .05 && !s.sw) stroke(f.c);
          break;
        }
        case O.paintImageXObject: case O.paintImageMaskXObject: case O.paintInlineImageXObject: case O.paintImageXObjectRepeat: P.images++;
      }
    });
    return P;
  };

  const pages = async (pdfjs, data, onpage) => {
    const task = pdfjs.getDocument({ data, disableFontFace: true, useSystemFonts: false, isEvalSupported: false, verbosity: 0, useWorkerFetch: false, useWasm: false });
    task.onPassword = () => { throw Object.assign(new Error('Dieses PDF ist mit einem Passwort geschützt.'), { user: true }); };
    const doc = await task.promise, out = [];
    try {
      for (let i = 1; i <= Math.min(doc.numPages, 60); i++) {
        onpage?.(i, doc.numPages); const p = await doc.getPage(i), ops = await p.getOperatorList(), cache = new Map();
        const get = (o, k) => { try { return o.get(k); } catch { return null; } };
        const path = (f, ch) => { const k = f.loadedName + '_path_' + ch; if (!cache.has(k)) { const d = get(p.commonObjs, k)?.path; cache.set(k, d ? flat(Array.from(d)) : null); } return cache.get(k); };
        out.push(page(pdfjs.OPS, p.getViewport({ scale: 1 }), ops, k => get(p.commonObjs, k), path)); p.cleanup();
      }
    } finally { await task.destroy(); }
    return out;
  };
  (globalThis.KL ??= {}).pdfPages = pages;
})();
