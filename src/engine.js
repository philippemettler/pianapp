// Prüfung des Spiels. Reine Logik ohne Browser, damit sie testbar bleibt.
(() => {
  const { midi } = KL;

  // Stück -> flache Notenliste mit Schlagposition, je Hand
  // Ein Takt kann in ts (Schläge) und sig (Taktart) vom Stück abweichen; r2 und l2 sind zweite Stimmen einer Hand.
  // e.tie[k]: Ton k ist vom vorherigen übergebunden und wird nicht neu angeschlagen.
  const starts = piece => { const s = [0]; for (const b of piece.bars) s.push(s.at(-1) + (b.ts ?? piece.ts)); return s; };
  const pulse = bar => { const [n, d] = (bar.sig || '4/4').split('/').map(Number); return d < 8 ? 1 : d === 8 && n % 3 === 0 && n > 3 ? 1.5 : 4 / d; };
  const flatten = piece => {
    const notes = [], st = starts(piece), last = new Map(), round = x => Math.round(x * 1e4) / 1e4;
    piece.bars.forEach((b, bar) => ['r', 'l', 'r2', 'l2'].forEach(vo => {
      let t = st[bar]; const hand = vo[0];
      b[vo]?.forEach((e, idx) => {
        e.n.forEach((n, k) => {
          const m = midi(n), key = hand + m; if (e.tie?.[k] && last.has(key)) { last.get(key).d += e.d; return; }
          const x = { midi: m, t: round(t), d: e.d, hand, vo, bar, idx, k, finger: e.f?.[k] }; notes.push(x); last.set(key, x);
        });
        t += e.d;
      });
    }));
    return notes.sort((a, b) => a.t - b.t || a.midi - b.midi);
  };
  const select = (notes, hands, from, to) => notes.filter(n => hands.includes(n.hand) && n.bar >= from && n.bar <= to);

  // Warte-Modus: Die Stelle geht erst weiter, wenn alle Töne liegen.
  class Wait {
    constructor(notes) {
      this.steps = [];
      for (const n of notes) { const s = this.steps.at(-1); if (s && Math.abs(s.t - n.t) < 1e-6) s.notes.push(n); else this.steps.push({ t: n.t, bar: n.bar, notes: [n], errors: 0, wrong: [] }); }
      this.i = 0; this.held = new Set(); this.fresh = new Set(); this.early = new Set();
    }
    get step() { return this.steps[this.i]; }
    get done() { return this.i >= this.steps.length; }
    need() { return this.step ? new Set(this.step.notes.map(n => n.midi)) : new Set(); }
    on(m) {
      if (this.done) return { type: 'after' };
      this.held.add(m);
      if (this.need().has(m)) { this.fresh.add(m); return this.check() || { type: 'ok' }; }
      const next = this.steps[this.i + 1]; // Legato: nächster Ton minimal zu früh, während die Stelle schon begonnen ist
      if (this.fresh.size && next?.notes.some(n => n.midi === m)) { this.early.add(m); return { type: 'early' }; }
      this.step.errors++; this.step.wrong.push(m);
      return { type: 'wrong', midi: m };
    }
    off(m) { this.held.delete(m); this.fresh.delete(m); this.early.delete(m); }
    check() {
      const need = this.need();
      if (this.fresh.size < need.size) return null;
      const finished = this.step; this.i++;
      this.fresh = new Set([...this.early].filter(m => this.held.has(m) && this.need().has(m))); this.early.clear();
      const chained = !this.done && this.check();
      return { type: 'step', steps: [finished, ...(chained ? chained.steps : [])] };
    }
    result() {
      const clean = this.steps.filter(s => !s.errors).length, bars = {};
      for (const s of this.steps) { const b = bars[s.bar] ??= { total: 0, bad: 0 }; b.total++; if (s.errors) b.bad++; }
      return { mode: 'wait', score: Math.round(100 * clean / this.steps.length), clean, total: this.steps.length, wrong: this.steps.reduce((a, s) => a + s.errors, 0), missed: 0, bars };
    }
  }

  // Durchspielen: Jeder Anschlag wird dem nächsten passenden Ton zugeordnet.
  class Play {
    constructor(notes, secPerBeat) {
      this.spb = secPerBeat; this.win = Math.min(0.3, 0.45 * secPerBeat);
      this.notes = notes.map(n => ({ ...n, src: n, s: n.t * secPerBeat, hit: null })); this.extra = [];
    }
    on(m, s) { // s: Sekunden ab Schlag 0
      let best = null;
      for (const n of this.notes) if (n.midi === m && n.hit === null && Math.abs(n.s - s) <= this.win && (!best || Math.abs(n.s - s) < Math.abs(best.s - s))) best = n;
      if (best) { best.hit = s - best.s; return { type: 'ok', note: best, dt: best.hit }; }
      if (s < this.notes[0].s - this.win) return { type: 'before' };
      let near = this.notes[0]; for (const n of this.notes) if (Math.abs(n.s - s) < Math.abs(near.s - s)) near = n;
      this.extra.push({ midi: m, s, bar: near.bar });
      return { type: 'wrong', midi: m };
    }
    missedUntil(s) { return this.notes.filter(n => n.hit === null && !n.flag && n.s + this.win < s).map(n => (n.flag = true, n)); }
    result() {
      const hit = this.notes.filter(n => n.hit !== null), total = this.notes.length, dts = hit.map(n => n.hit * 1000).sort((a, b) => a - b);
      const TOL = 90, bars = {};
      const med = dts.length ? dts[Math.floor(dts.length / 2)] : 0;
      for (const n of this.notes) { const b = bars[n.bar] ??= { total: 0, bad: 0 }; b.total++; if (n.hit === null) b.bad++; else if (Math.abs(n.hit) * 1000 > TOL) b.bad += 0.5; }
      for (const e of this.extra) (bars[e.bar] ??= { total: 1, bad: 0 }).bad++;
      return { mode: 'play', score: Math.round(100 * hit.length / Math.max(1, total + this.extra.length)), hit: hit.length, total, wrong: this.extra.length, missed: total - hit.length,
        inTime: hit.length ? Math.round(100 * hit.filter(n => Math.abs(n.hit) * 1000 <= TOL).length / hit.length) : 0, early: hit.filter(n => n.hit * 1000 < -TOL).length, late: hit.filter(n => n.hit * 1000 > TOL).length, median: Math.round(med), bars };
    }
  }

  // Schwächste Stelle: der Takt mit der höchsten Fehlerquote plus ein Nachbartakt
  const weakSpot = (res, from, to) => {
    const e = Object.entries(res.bars).map(([b, x]) => [+b, x.bad / x.total]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    if (!e.length || to - from < 2) return null;
    const b = e[0][0], q = i => { const x = res.bars[i]; return x ? x.bad / x.total : 0; };
    return b >= to || (b > from && q(b - 1) > q(b + 1)) ? [b - 1, b] : [b, b + 1];
  };

  // Lernstufen: Hände einzeln, zusammen, dann im Tempo
  const STAGES = [
    { name: 'Rechte Hand', short: 'Rechts', hands: 'r', mode: 'wait', speed: 1 }, { name: 'Linke Hand', short: 'Links', hands: 'l', mode: 'wait', speed: 1 },
    { name: 'Beide Hände', short: 'Beide', hands: 'rl', mode: 'wait', speed: 1 }, { name: 'Durchspielen, 60 % Tempo', short: '60 %', hands: 'rl', mode: 'play', speed: .6 },
    { name: 'Durchspielen, 80 % Tempo', short: '80 %', hands: 'rl', mode: 'play', speed: .8 }, { name: 'Durchspielen, volles Tempo', short: '100 %', hands: 'rl', mode: 'play', speed: 1 }];
  const PASS = 85;
  // Spielt nur eine Hand, entfallen die Stufen der anderen und „Beide Hände“
  const stageFor = (piece, s) => piece.only === 'r' && (s === 1 || s === 2) ? 3 : piece.only === 'l' && s === 0 ? 1 : piece.only === 'l' && s === 2 ? 3 : s;

  // Temposteigerung: langsam beginnen, nach jedem gelungenen Durchspielen 10 Punkte schneller bis zum Ziel.
  // Wer schon eine Tempostufe geschafft hat, beginnt bei der zuletzt geschafften.
  const tenth = x => Math.round(x * 10) / 10;
  const rampStart = (stage, goal) => tenth(Math.max(.4, Math.min(Math.max(.6, STAGES[Math.min(5, Math.max(3, stage))].speed - .2), goal - .2)));
  const rampNext = (speed, goal) => speed >= goal ? null : Math.min(goal, tenth(speed + .1));
  // Stufe, die ein Durchspielen in diesem Tempo prüft; Zwischentempi prüfen keine
  const stageAt = speed => { const i = STAGES.findIndex(s => s.mode === 'play' && s.speed === speed); return i < 0 ? null : i; };

  // ---------- Lektion ----------
  const PLAN = { 15: { warmup: 3, coord: 4, song: 8 }, 30: { warmup: 5, coord: 6, acc: 7, read: 3, song: 9 }, 45: { warmup: 6, coord: 9, acc: 10, read: 5, song: 15 } };
  const pickItem = (pool, prog, now, skip = []) => {
    const DAY = 864e5, st = i => prog[i.id]?.stage ?? 0, last = i => prog[i.id]?.last ?? 0;
    const c = pool.filter(i => !skip.includes(i.id)); if (!c.length) return pool[0];
    const open = c.filter(i => st(i) < 6), due = c.filter(i => st(i) >= 6 && now - last(i) > 7 * DAY).sort((a, b) => last(a) - last(b));
    const begun = open.filter(i => last(i)).sort((a, b) => last(b) - last(a)), rank = i => i.path ?? i.level * 10 + (i.song ? 100 : 0), fresh = open.filter(i => !last(i)).sort((a, b) => rank(a) - rank(b));
    return begun[0] || (fresh[0] && (!due[0] || fresh[0].level <= 3) ? fresh[0] : null) || due[0] || fresh[0] || c.sort((a, b) => last(a) - last(b))[0];
  };
  // Warmups wechseln: bis zur erreichten Stufe reihum, das am längsten nicht gespielte zuerst
  const pickWarmup = (pool, prog, skip = []) => {
    const solid = pool.filter(i => (prog[i.id]?.stage ?? 0) >= 4).length, lvl = 1 + Math.floor(solid / 2);
    const c = pool.filter(i => i.level <= lvl && !skip.includes(i.id));
    return [...(c.length ? c : pool)].sort((a, b) => (prog[a.id]?.last ?? 0) - (prog[b.id]?.last ?? 0) || a.level - b.level)[0];
  };
  const makeLesson = (minutes, items, own, prog, now) => Object.entries(PLAN[minutes]).map(([cat, min]) => {
    if (cat === 'read') return { cat, min, id: 'blatt' };
    const pool = items.filter(i => i.cat === cat).concat(cat === 'song' ? own : []);
    return { cat, min, id: (cat === 'warmup' ? pickWarmup(pool, prog) : pickItem(pool, prog, now)).id };
  });

  Object.assign(KL, { starts, pulse, flatten, select, Wait, Play, weakSpot, STAGES, stageFor, stageAt, rampStart, rampNext, PASS, PLAN, pickItem, pickWarmup, makeLesson });
})();
