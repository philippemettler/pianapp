// Notenbild mit VexFlow. Liefert Zugriff auf Elemente und die x-Position jedes Schlags.
(() => {
  const { Renderer, Stave, StaveNote, Voice, Formatter, Accidental, Beam, StaveConnector, Dot, Fraction } = VexFlow;
  KL.score = {
    ready: Promise.all(['30px Bravura', '16px Academico'].map(f => document.fonts.load(f))),
    render(box, piece, { from = 0, to = piece.bars.length - 1, hands = 'rl', fingers = true } = {}) {
      box.replaceChildren();
      const W = Math.max(330, box.clientWidth), H = 240, HEAD = 74 + Math.abs(keySize(piece.key)) * 11, first = 26;
      const need = b => 44 + 34 * Math.max(3, ...['r', 'l'].map(h => b[h].length + b[h].filter(e => e.n.some(n => n.length > 2)).length * .4));
      const systems = []; let cur = null, w = 0;
      for (let i = from; i <= to; i++) { const n = need(piece.bars[i]); if (!cur || w + n > W - 24) { systems.push(cur = []); w = HEAD + (i === from ? first : 0); } cur.push(i); w += n; }
      // Einzelner Takt am Ende: vom vorherigen System ausgleichen
      if (systems.length > 1 && systems.at(-1).length === 1 && systems.at(-2).length > 2) systems.at(-1).unshift(systems.at(-2).pop());
      const r = new Renderer(box, Renderer.Backends.SVG); r.resize(W, systems.length * H + 10);
      const ctx = r.getContext(), svg = box.querySelector('svg'), els = new Map(), lines = [];
      const text = (s, x, y, cls) => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.textContent = s; t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', cls); svg.append(t); return t; };
      systems.forEach((bars, si) => {
        const y = si * H, head = HEAD + (si ? 0 : first), total = bars.reduce((a, i) => a + need(piece.bars[i]), 0), free = W - 24 - head;
        // Letztes, kurzes System nicht übermässig dehnen
        const scale = Math.min(free / total, si && si === systems.length - 1 ? 1.7 : 9);
        let x = 20; const pts = [];
        bars.forEach((i, bi) => {
          const bar = piece.bars[i], bw = need(bar) * scale + (bi ? 0 : head);
          const top = new Stave(x, y + 32, bw), low = new Stave(x, y + 124, bw);
          if (!bi) { top.addClef('treble').addKeySignature(piece.key); low.addClef('bass').addKeySignature(piece.key); if (!si) { top.addTimeSignature(piece.ts + '/4'); low.addTimeSignature(piece.ts + '/4'); } }
          if (i === piece.bars.length - 1) { top.setEndBarType(3); low.setEndBarType(3); }
          const sx = Math.max(top.getNoteStartX(), low.getNoteStartX()); top.setNoteStartX(sx); low.setNoteStartX(sx);
          top.setContext(ctx).draw(); low.setContext(ctx).draw();
          if (!bi) for (const t of ['brace', 'singleLeft']) new StaveConnector(top, low).setType(t).setContext(ctx).draw();
          new StaveConnector(top, low).setType(i === piece.bars.length - 1 ? 'boldDoubleRight' : 'singleRight').setContext(ctx).draw();
          const mk = (evs, clef) => evs.map(e => {
            const d = KL.DUR[e.d], dot = d.endsWith('.'), base = d[0] === 'e' ? '8' : d[0] === 's' ? '16' : d[0];
            const whole = !e.n.length && e.d === piece.ts; // Ganztaktpause
            const n = new StaveNote({ clef, keys: e.n.length ? e.n.map(k => k.slice(0, -1) + '/' + k.at(-1)) : [clef === 'treble' ? 'b/4' : 'd/3'], duration: (whole ? 'w' : base) + (dot && !whole ? 'd' : '') + (e.n.length ? '' : 'r'), autoStem: true });
            if (dot && !whole) Dot.buildAndAttach([n], { all: true });
            return n;
          });
          const R = mk(bar.r, 'treble'), L = mk(bar.l, 'bass'), V = ns => new Voice({ numBeats: piece.ts, beatValue: 4 }).setMode(Voice.Mode.SOFT).addTickables(ns), vr = V(R), vl = V(L);
          Accidental.applyAccidentals([vr], piece.key); Accidental.applyAccidentals([vl], piece.key);
          const beams = [['r', R], ['l', L]].flatMap(([h, ns]) => Beam.generateBeams(ns, { groups: [new Fraction(1, 4)] }).map(b => [h, b]));
          new Formatter().joinVoices([vr]).joinVoices([vl]).format([vr, vl], x + bw - sx - 14);
          vr.draw(ctx, top); vl.draw(ctx, low); beams.forEach(([h, b]) => { b.setContext(ctx).draw(); if (!hands.includes(h)) b.getSVGElement()?.classList.add('dim'); });
          const beatX = [];
          [['r', R], ['l', L]].forEach(([h, ns]) => {
            let t = i * piece.ts, prev = '';
            ns.forEach((n, idx) => {
              const e = bar[h][idx], el = n.getSVGElement(), nx = n.getAbsoluteX() + 6;
              if (e.n.length) els.set(h + i + ':' + idx, el);
              if (!hands.includes(h)) el?.classList.add('dim');
              beatX.push([t, nx]);
              if (fingers && e.f && hands.includes(h) && prev !== e.n.join()) {
                const bb = n.getBoundingBox(), up = h === 'r';
                text(e.f.join(' '), nx, up ? Math.min(bb.getY(), y + 70) - 5 : Math.max(bb.getY() + bb.getH(), y + 206) + 13, 'finger').setAttribute('text-anchor', 'middle');
              }
              prev = e.n.join(); t += e.d;
            });
          });
          const at = b => { const c = beatX.filter(p => p[0] <= b + 1e-6).sort((a, z) => z[0] - a[0])[0]; return c ? c[1] : sx; };
          (bar.chords || []).forEach(([b, s]) => text(s, at(i * piece.ts + b) - 6, y + 18, 'chord'));
          text(i + 1, x + 2, y + 18, 'barno').setAttribute('opacity', bar.chords?.length && bi ? 0 : 1);
          pts.push(...beatX, [(i + 1) * piece.ts - 0.001, x + bw - 4]);
          x += bw;
        });
        pts.sort((a, b) => a[0] - b[0]);
        lines.push({ t0: bars[0] * piece.ts, t1: (bars.at(-1) + 1) * piece.ts, y, h: H, pts });
      });
      return {
        el: n => els.get(n.hand + n.bar + ':' + n.idx),
        clear: () => els.forEach(e => e.classList.remove('now', 'ok', 'bad')),
        pos: t => {
          const s = lines.find(l => t >= l.t0 && t < l.t1) || (t < lines[0].t0 ? lines[0] : lines.at(-1));
          let a = s.pts[0], b = a; for (const p of s.pts) { if (p[0] <= t) a = p; else { b = p; break; } b = p; }
          const f = b[0] > a[0] ? Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))) : 0;
          return { x: a[1] + (b[1] - a[1]) * f, y: s.y, h: s.h };
        }
      };
    }
  };
  function keySize(k) { return { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, F: 1, Bb: 2, Eb: 3, Ab: 4, Db: 5 }[k]; }
})();
