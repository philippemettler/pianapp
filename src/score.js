// Notenbild mit VexFlow. Liefert Zugriff auf Elemente und die x-Position jedes Schlags.
(() => {
  const { Renderer, Stave, StaveNote, GhostNote, StaveTie, Tuplet, Voice, Formatter, Accidental, Beam, StaveConnector, Dot, Fraction } = VexFlow;
  KL.score = {
    ready: Promise.all(['30px Bravura', '16px Academico'].map(f => document.fonts.load(f))),
    render(box, piece, { from = 0, to = piece.bars.length - 1, hands = 'rl', fingers = true } = {}) {
      box.replaceChildren();
      const st = KL.starts(piece), sigOf = i => piece.bars[i].sig || piece.ts + '/4', newSig = i => i > from && sigOf(i) !== sigOf(i - 1);
      const W = Math.max(330, box.clientWidth), H = 240, HEAD = 74 + Math.abs(keySize(piece.key)) * 11, first = 26;
      const need = b => 44 + 34 * Math.max(3, ...['r', 'l', 'r2', 'l2'].map(h => b[h] ? b[h].length + b[h].filter(e => e.n.some(n => n.length > 2)).length * .4 : 0)) + (b.r2 || b.l2 ? 24 : 0);
      const systems = []; let cur = null, w = 0;
      for (let i = from; i <= to; i++) { const n = need(piece.bars[i]); if (!cur || w + n > W - 24) { systems.push(cur = []); w = HEAD + (i === from ? first : 0); } cur.push(i); w += n; }
      // Einzelner Takt am Ende: vom vorherigen System ausgleichen
      if (systems.length > 1 && systems.at(-1).length === 1 && systems.at(-2).length > 2) systems.at(-1).unshift(systems.at(-2).pop());
      const r = new Renderer(box, Renderer.Backends.SVG); r.resize(W, systems.length * H + 10);
      const ctx = r.getContext(), svg = box.querySelector('svg'), els = new Map(), lines = [], ties = [], open = new Map();
      const text = (s, x, y, cls) => { const t = document.createElementNS('http://www.w3.org/2000/svg', 'text'); t.textContent = s; t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', cls); svg.append(t); return t; };
      systems.forEach((bars, si) => {
        const y = si * H, head = HEAD + (si ? 0 : first), total = bars.reduce((a, i) => a + need(piece.bars[i]), 0), free = W - 24 - head;
        // Letztes, kurzes System nicht übermässig dehnen
        const scale = Math.min(free / total, si && si === systems.length - 1 ? 1.7 : 9);
        let x = 20; const pts = [];
        bars.forEach((i, bi) => {
          const bar = piece.bars[i], bw = need(bar) * scale + (bi ? 0 : head);
          const top = new Stave(x, y + 32, bw), low = new Stave(x, y + 124, bw);
          if (!bi) { top.addClef('treble').addKeySignature(piece.key); low.addClef('bass').addKeySignature(piece.key); }
          if ((!bi && !si) || newSig(i)) { top.addTimeSignature(sigOf(i)); low.addTimeSignature(sigOf(i)); }
          if (i === piece.bars.length - 1) { top.setEndBarType(3); low.setEndBarType(3); }
          const sx = Math.max(top.getNoteStartX(), low.getNoteStartX()); top.setNoteStartX(sx); low.setNoteStartX(sx);
          top.setContext(ctx).draw(); low.setContext(ctx).draw();
          if (!bi) for (const t of ['brace', 'singleLeft']) new StaveConnector(top, low).setType(t).setContext(ctx).draw();
          new StaveConnector(top, low).setType(i === piece.bars.length - 1 ? 'boldDoubleRight' : 'singleRight').setContext(ctx).draw();
          const beats = st[i + 1] - st[i];
          const mk = (evs, clef, stem) => evs.map(e => {
            const d = KL.DUR[e.d], dot = e.w ? e.w.endsWith('d') : d.endsWith('.'), base = e.w ? e.w.replace('d', '') : d[0] === 'e' ? '8' : d[0] === 's' ? '16' : d[0];
            if (e.hide) return new GhostNote({ duration: base + (dot ? 'd' : ''), dots: dot ? 1 : 0 });
            const whole = !e.n.length && (e.full || e.d === piece.ts); // Ganztaktpause
            const n = new StaveNote({ clef, keys: e.n.length ? e.n.map(k => k.slice(0, -1) + '/' + k.at(-1)) : [clef === 'treble' ? 'b/4' : 'd/3'], duration: (whole ? 'w' : base) + (dot && !whole ? 'd' : '') + (e.n.length ? '' : 'r'), ...(stem && e.n.length ? { stemDirection: stem } : { autoStem: true }) });
            if (dot && !whole) Dot.buildAndAttach([n], { all: true });
            return n;
          });
          const parts = ['r', 'l', 'r2', 'l2'].filter(v => bar[v]).map(v => { const stem = bar[v[0] + '2'] ? (v[1] ? -1 : 1) : 0; return { v, h: v[0], stem, ns: mk(bar[v], v[0] === 'r' ? 'treble' : 'bass', stem) }; });
          const groups = [KL.pulse({ sig: sigOf(i) }) === 1.5 ? new Fraction(3, 8) : new Fraction(1, 4)], tuplets = [];
          for (const p of parts) for (let a = 0; a < p.ns.length; a++) { const id = bar[p.v][a].tup; if (!id) continue; let b = a; while (bar[p.v][b + 1]?.tup === id) b++; tuplets.push([p, p.ns.slice(a, b + 1)]); a = b; }
          const tups = tuplets.map(([p, ns]) => [p.h, new Tuplet(ns, { numNotes: 3, notesOccupied: 2, location: p.stem < 0 ? -1 : 1 })]);
          for (const p of parts) p.voice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT).addTickables(p.ns);
          const vr = parts.filter(p => p.h === 'r').map(p => p.voice), vl = parts.filter(p => p.h === 'l').map(p => p.voice);
          Accidental.applyAccidentals(vr, piece.key); Accidental.applyAccidentals(vl, piece.key);
          const beams = parts.flatMap(p => Beam.generateBeams(p.ns, { groups, ...(p.stem ? { stemDirection: p.stem } : {}) }).map(b => [p.h, b]));
          new Formatter().joinVoices(vr).joinVoices(vl).format([...vr, ...vl], x + bw - sx - 14);
          parts.forEach(p => p.voice.draw(ctx, p.h === 'r' ? top : low)); tups.forEach(([h, t]) => { t.setContext(ctx).draw(); if (!hands.includes(h)) t.getSVGElement?.()?.classList.add('dim'); }); beams.forEach(([h, b]) => { b.setContext(ctx).draw(); if (!hands.includes(h)) b.getSVGElement()?.classList.add('dim'); });
          const beatX = [];
          parts.forEach(({ v, h, ns }) => {
            let t = st[i], prev = '';
            ns.forEach((n, idx) => {
              const e = bar[v][idx]; if (e.hide) { t += e.d; return; } const el = n.getSVGElement(), nx = n.getAbsoluteX() + 6;
              e.n.forEach((name, k) => { const key = h + KL.midi(name), o = open.get(key); if (e.tie?.[k] && o) ties.push({ h, a: o, b: { n, k, si } }); open.set(key, { n, k, si }); });
              if (e.n.length) els.set(v + i + ':' + idx, el);
              if (!hands.includes(h)) el?.classList.add('dim');
              beatX.push([t, nx]);
              if (fingers && e.f && hands.includes(h) && prev !== e.n.join()) {
                const bb = n.getBoundingBox(), up = bar[h + '2'] ? v === h : h === 'r';
                text(e.f.join(' '), nx, up ? Math.min(bb.getY(), y + 70) - 5 : Math.max(bb.getY() + bb.getH(), y + 206) + 13, 'finger').setAttribute('text-anchor', 'middle');
              }
              prev = e.n.join(); t += e.d;
            });
          });
          const at = b => { const c = beatX.filter(p => p[0] <= b + 1e-6).sort((a, z) => z[0] - a[0])[0]; return c ? c[1] : sx; };
          (bar.chords || []).forEach(([b, s]) => text(s, at(st[i] + b) - 6, y + 18, 'chord'));
          text(i + 1, x + 2, y + 18, 'barno').setAttribute('opacity', bar.chords?.length && bi ? 0 : 1);
          pts.push(...beatX, [st[i + 1] - 0.001, x + bw - 4]);
          x += bw;
        });
        pts.sort((a, b) => a[0] - b[0]);
        lines.push({ t0: st[bars[0]], t1: st[bars.at(-1) + 1], y, h: H, pts });
      });
      // Haltebögen; über einen Zeilenwechsel in zwei Teilen
      for (const { h, a, b } of ties) for (const x of a.si === b.si ? [{ firstNote: a.n, lastNote: b.n, firstIndexes: [a.k], lastIndexes: [b.k] }] : [{ firstNote: a.n, firstIndexes: [a.k], lastIndexes: [a.k] }, { lastNote: b.n, firstIndexes: [b.k], lastIndexes: [b.k] }]) {
        const t = new StaveTie(x); t.setContext(ctx).draw(); if (!hands.includes(h)) t.getSVGElement?.()?.classList.add('dim');
      }
      return {
        el: n => els.get((n.vo || n.hand) + n.bar + ':' + n.idx),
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
  function keySize(k) { return { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: 1, Bb: 2, Eb: 3, Ab: 4, Db: 5, Gb: 6, Cb: 7 }[k]; }
})();
