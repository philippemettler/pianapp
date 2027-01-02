// Notenbild mit VexFlow. Liefert Zugriff auf Elemente und die x-Position jedes Schlags.
(() => {
  const { Renderer, Stave, StaveNote, GhostNote, StaveTie, Tuplet, Voice, Formatter, Accidental, Beam, StaveConnector, Dot, Fraction } = VexFlow;
  KL.score = {
    ready: Promise.all(['30px Bravura', '16px Academico'].map(f => document.fonts.load(f))),
    render(box, piece, { from = 0, to = piece.bars.length - 1, hands = 'rl', beats, fingers = true } = {}) {
      box.replaceChildren();
      const st = KL.starts(piece), sigOf = i => piece.bars[i].sig || piece.ts + '/4', newSig = i => i > from && sigOf(i) !== sigOf(i - 1);
      const W = Math.max(330, box.clientWidth), H = 240, idx = Array.from({ length: to - from + 1 }, (_, j) => from + j), len = i => st[i + 1] - st[i];
      // Alle Takte sind gleich breit, auch Auftakte und Taktwechsel. Im Takt sind Zeit und Weg proportional, der Positionsstrich läuft also bei gleich langen Takten gleichmässig durch.
      const built = new Map(idx.map(i => [i, build(piece.bars[i], piece, st[i], sigOf(i))])), LEFT = 20;
      const first = Math.max(...idx.map(i => built.get(i).left)); // Platz für Vorzeichen vor der Eins
      const lead = first + 17 + (idx.some(newSig) ? 24 : 0);      // Taktstrich bis Kopfmitte der Eins
      const probe = new Stave(0, 0, 400).addClef('treble').addKeySignature(piece.key).addTimeSignature(sigOf(from));
      const x0 = LEFT + probe.getNoteStartX() + first + 14, free = W - Math.max(12, lead - 6) - x0 + lead; // Eins des ersten Takts, Platz bis zum letzten Taktstrich
      const need = Math.max(...idx.map(i => len(i) * Math.max(146 / Math.max(3, len(i)), built.get(i).perBeat(lead)))), per = Math.max(1, Math.min(idx.length, Math.floor(free / need + .001)));
      const tail = free / per < need - .01 ? 4 : lead, bw0 = (free - lead + tail) / per; // dichter Takt auf schmalem Bildschirm: Schlussstrich weiter nach rechts
      const systems = []; for (let j = 0; j < idx.length; j += per) systems.push(idx.slice(j, j + per));
      const xOf = (bars, t) => { let j = bars.length - 1; while (j && t < st[bars[j]] - 1e-9) j--; return x0 + bw0 * (j + (t - st[bars[j]]) / len(bars[j])); };
      const r = new Renderer(box, Renderer.Backends.SVG); r.resize(W, systems.length * H + 10);
      const ctx = r.getContext(), svg = box.querySelector('svg'), els = new Map(), lines = [], ties = [], heads = [], rests = [], open = new Map();
      const text = (s, x, y, cls) => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.textContent = s; t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', cls); svg.append(t); return t; };
      systems.forEach((bars, si) => {
        const y = si * H, xAt = t => xOf(bars, t); let r = 0, l = 0; // oberste Linie beider Systeme
        bars.forEach((i, bi) => {
          const bar = piece.bars[i], x = bi ? xAt(st[i]) - lead : LEFT, bw = xAt(st[i + 1]) - (bi === bars.length - 1 ? tail : lead) - x;
          const top = new Stave(x, y + 32, bw), low = new Stave(x, y + 124, bw);
          if (!bi) { top.addClef('treble').addKeySignature(piece.key); low.addClef('bass').addKeySignature(piece.key); }
          if ((!bi && !si) || newSig(i)) { top.addTimeSignature(sigOf(i)); low.addTimeSignature(sigOf(i)); }
          if (i === piece.bars.length - 1) { top.setEndBarType(3); low.setEndBarType(3); }
          const sx = Math.max(top.getNoteStartX(), low.getNoteStartX()); top.setNoteStartX(sx); low.setNoteStartX(sx);
          r = top.getYForLine(0); l = low.getYForLine(0); top.setContext(ctx).draw(); low.setContext(ctx).draw();
          if (!bi) for (const t of ['brace', 'singleLeft']) new StaveConnector(top, low).setType(t).setContext(ctx).draw();
          new StaveConnector(top, low).setType(i === piece.bars.length - 1 ? 'boldDoubleRight' : 'singleRight').setContext(ctx).draw();
          const { parts, tups, beams } = built.get(i);
          for (const p of parts) p.ns.forEach((n, j) => { n.setStave(p.h === 'r' ? top : low); const c = n.getTickContext(); c.setX(xAt(p.ts[j]) - 6 - (n.getAbsoluteX() - c.getX())); });
          parts.forEach(p => p.voice.draw(ctx, p.h === 'r' ? top : low)); tups.forEach(([h, t]) => { t.setContext(ctx).draw(); if (!hands.includes(h)) t.getSVGElement?.()?.classList.add('dim'); }); beams.forEach(([h, b]) => { b.setContext(ctx).draw(); if (!hands.includes(h)) b.getSVGElement()?.classList.add('dim'); });
          parts.forEach(({ v, h, ns }) => {
            let t = st[i], prev = '';
            ns.forEach((n, idx) => {
              const e = bar[v][idx]; if (e.hide) { t += e.d; return; } const el = n.getSVGElement(), nx = xAt(t);
              e.n.forEach((name, k) => { const key = h + KL.midi(name), o = open.get(key); if (e.tie?.[k] && o) ties.push({ h, a: o, b: { n, k, si } }); open.set(key, { n, k, si }); });
              if (e.n.length) { els.set(v + i + ':' + idx, el); n.getYs().forEach((hy, k) => heads.push({ vo: v, bar: i, idx, k, x: nx, y: hy, t })); }
              else rests.push({ vo: v, bar: i, idx, x: nx, y: y + (h === 'r' ? 92 : 184), t, d: e.d, rest: true });
              if (!hands.includes(h)) el?.classList.add('dim');
              if (fingers && e.f && hands.includes(h) && prev !== e.n.join()) {
                const bb = n.getBoundingBox(), up = bar[h + '2'] ? v === h : h === 'r';
                text(e.f.join(' '), nx, up ? Math.min(bb.getY(), y + 70) - 5 : Math.max(bb.getY() + bb.getH(), y + 206) + 13, 'finger').setAttribute('text-anchor', 'middle');
              }
              prev = e.n.join(); t += e.d;
            });
          });
          (bar.chords || []).forEach(([b, s]) => text(s, xAt(st[i] + b) - 6, y + 18, 'chord'));
          // Hilfslinien mit Zahl auf jedem Viertel, bei Achteltakten auf jedem Achtel; zuunterst, damit sie keine Note verdecken
          if (beats) for (let b = 0, u = sigOf(i).endsWith('/8') ? .5 : 1; b < len(i) - 1e-6; b += u) {
            const bx = xAt(st[i] + b), g = document.createElementNS('http://www.w3.org/2000/svg', 'line'); for (const [k, v] of Object.entries({ x1: bx, x2: bx, y1: y + 40, y2: l + 52, class: 'viertel' })) g.setAttribute(k, v);
            svg.prepend(g, text(b / u + 1, bx, y + 34, 'zaehl'));
          }
          text(i + 1, x + 2, y + 18, 'barno').setAttribute('opacity', bar.chords?.length && bi ? 0 : 1);
        });
        lines.push({ bars, t0: st[bars[0]], t1: st[bars.at(-1) + 1], y, h: H, r, l });
      });
      // Haltebögen; über einen Zeilenwechsel in zwei Teilen
      for (const { h, a, b } of ties) for (const x of a.si === b.si ? [{ firstNote: a.n, lastNote: b.n, firstIndexes: [a.k], lastIndexes: [b.k] }] : [{ firstNote: a.n, firstIndexes: [a.k], lastIndexes: [a.k] }, { lastNote: b.n, firstIndexes: [b.k], lastIndexes: [b.k] }]) {
        const t = new StaveTie(x); t.setContext(ctx).draw(); if (!hands.includes(h)) t.getSVGElement?.()?.classList.add('dim');
      }
      const timeAt = (bars, x) => { const u = Math.max(0, Math.min(bars.length - .001, (x - x0) / bw0)), i = bars[Math.floor(u)]; return st[i] + (u % 1) * len(i); };
      return {
        el: n => els.get((n.vo || n.hand) + n.bar + ':' + n.idx),
        // Notenkopf an einer Stelle des Notenbilds, für das Antippen
        head: (x, y) => { let best = null, d = 22; for (const h of [...heads, ...rests]) { const q = Math.hypot((h.x - x) * .8, h.y - y); if (q < d) { d = q; best = h; } } return best; },
        heads, rests,
        // Stelle im Notenbild als Zeit, Hand und Stufe (c0 = 0), für neue Töne
        at: (x, y) => { const s = lines.find(l => y >= l.y && y < l.y + l.h), h = s && y > (s.r + 40 + s.l) / 2 ? 'l' : 'r'; return s && x > x0 - 20 ? { t: timeAt(s.bars, x), hand: h, step: (h === 'r' ? 38 : 26) - Math.round((y - s[h]) / 5) } : null; },
        // Markierter Ton; am Ring lässt er sich senkrecht ziehen, eine Stufe sind 5 Punkte
        ring: (h, { drag, drop } = {}) => {
          svg.querySelectorAll('.ring,.grip').forEach(e => e.remove()); if (!h) return;
          const [c, g] = [['ring', 11], ['grip', 22]].map(([cls, r]) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('class', cls); c.setAttribute('cx', h.x); c.setAttribute('cy', h.y); c.setAttribute('r', r); svg.append(c); return c; });
          if (!drop) { g.remove(); return; }
          g.onpointerdown = e => {
            e.preventDefault(); g.setPointerCapture(e.pointerId); let n = 0;
            g.onpointermove = m => { const s = Math.round((e.clientY - m.clientY) / 5); if (s !== n) { n = s; c.setAttribute('cy', h.y - 5 * n); drag?.(n); } };
            g.onpointerup = () => { g.onpointermove = g.onpointerup = g.onpointercancel = null; drop(n); }; g.onpointercancel = () => { g.onpointermove = g.onpointerup = g.onpointercancel = null; c.setAttribute('cy', h.y); drag?.(0); };
          };
        },
        clear: () => els.forEach(e => e.classList.remove('now', 'ok', 'bad')),
        pos: t => {
          const s = lines.find(l => t >= l.t0 && t < l.t1) || (t < lines[0].t0 ? lines[0] : lines.at(-1));
          return { x: xOf(s.bars, Math.max(t, s.t0)), y: s.y, h: s.h };
        }
      };
    }
  };
  // Setzt einen Takt ohne Lage auf dem Blatt und misst, wie viel Platz seine Noten brauchen
  function build(bar, piece, t0, sig) {
    const mk = (evs, clef, stem) => evs.map(e => {
      const d = KL.DUR[e.d], dot = e.w ? e.w.endsWith('d') : d.endsWith('.'), base = e.w ? e.w.replace('d', '') : d[0] === 'e' ? '8' : d[0] === 's' ? '16' : d[0];
      if (e.hide) return new GhostNote({ duration: base + (dot ? 'd' : ''), dots: dot ? 1 : 0 });
      const whole = !e.n.length && (e.full || e.d === piece.ts); // Ganztaktpause
      const n = new StaveNote({ clef, keys: e.n.length ? e.n.map(k => k.slice(0, -1) + '/' + k.at(-1)) : [clef === 'treble' ? 'b/4' : 'd/3'], duration: (whole ? 'w' : base) + (dot && !whole ? 'd' : '') + (e.n.length ? '' : 'r'), ...(stem && e.n.length ? { stemDirection: stem } : { autoStem: true }) });
      if (dot && !whole) Dot.buildAndAttach([n], { all: true });
      return n;
    });
    const parts = ['r', 'l', 'r2', 'l2'].filter(v => bar[v]).map(v => { const stem = bar[v[0] + '2'] ? (v[1] ? -1 : 1) : 0; let t = t0; return { v, h: v[0], stem, ts: bar[v].map(e => (t += e.d) - e.d), ns: mk(bar[v], v[0] === 'r' ? 'treble' : 'bass', stem) }; });
    const groups = [KL.pulse({ sig }) === 1.5 ? new Fraction(3, 8) : new Fraction(1, 4)], tuplets = [];
    for (const p of parts) for (let a = 0; a < p.ns.length; a++) { const id = bar[p.v][a].tup; if (!id) continue; let b = a; while (bar[p.v][b + 1]?.tup === id) b++; tuplets.push([p, p.ns.slice(a, b + 1)]); a = b; }
    const tups = tuplets.map(([p, ns]) => [p.h, new Tuplet(ns, { numNotes: 3, notesOccupied: 2, location: p.stem < 0 ? -1 : 1 })]);
    for (const p of parts) p.voice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT).addTickables(p.ns);
    const vr = parts.filter(p => p.h === 'r').map(p => p.voice), vl = parts.filter(p => p.h === 'l').map(p => p.voice);
    Accidental.applyAccidentals(vr, piece.key); Accidental.applyAccidentals(vl, piece.key);
    const beams = parts.flatMap(p => Beam.generateBeams(p.ns, { groups, ...(p.stem ? { stemDirection: p.stem } : {}) }).map(b => [p.h, b]));
    new Formatter().joinVoices(vr).joinVoices(vl).format([...vr, ...vl], 0);
    // Je Notensystem: Einsatzzeit -> Platz links (Vorzeichen) und rechts (Kopf, Punkte)
    const rows = ['r', 'l'].map(h => {
      const m = new Map();
      for (const p of parts) if (p.h === h) p.ns.forEach((n, j) => { if (bar[p.v][j].hide) return; const g = n.getMetrics(), t = +(p.ts[j] - t0).toFixed(4), o = m.get(t) || { t, l: 0, r: 0 }; o.l = Math.max(o.l, g.modLeftPx + g.leftDisplacedHeadPx); o.r = Math.max(o.r, g.notePx + g.rightDisplacedHeadPx + g.modRightPx); m.set(t, o); });
      return [...m.values()].sort((a, b) => a.t - b.t);
    });
    rows.push((bar.chords || []).map(([t, s]) => ({ t, l: 0, r: s.length * 10 })));
    const end = parts.length ? Math.max(...parts.map(p => bar[p.v].reduce((a, e) => a + e.d, 0))) : 4;
    return { parts, tups, beams, left: Math.max(0, ...rows.map(r => r[0]?.t === 0 ? r[0].l : 0)),
      perBeat: lead => Math.max(0, ...rows.flatMap(r => r.map((o, j) => { const n = r[j + 1]; return n ? (o.r + 3 + n.l) / (n.t - o.t) : end > o.t ? (o.r - 3 + lead) / (end - o.t) : 0; }))) };
  }
})();
