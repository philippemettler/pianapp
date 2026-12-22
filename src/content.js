// Übungskatalog. Ein Stück: {id,title,cat,level,key,ts,tempo,bars:[{r:[ev],l:[ev],chords:[[beat,sym]]}],backing}
// Ereignis: {n:['c4'], d:Schläge, f:[Finger]}; leeres n = Pause. Notation: "c4q:1 c4+e4+g4h:1-3-5 rq | ..."
(() => {
  const { midi, BEATS, parseChord, voice, near, at, guessKey, LETTERS, inKey } = KL;

  const parse = s => s.trim().split('|').map(b => b.trim().split(/\s+/).filter(Boolean).map(t => {
    const m = /^(r|[a-g][#b]?\d(?:\+[a-g][#b]?\d)*)([whqes]\.?)(?::([\d-]+))?$/.exec(t);
    if (!m) throw new Error('Token: ' + t);
    return { n: m[1] === 'r' ? [] : m[1].split('+'), d: BEATS[m[2]], f: m[3] ? m[3].split('-').map(Number) : null };
  }));
  const zip = (r, l, chords) => r.map((x, i) => ({ r: x, l: l[i], chords: chords ? chords[i] : [] }));
  const ev = (n, d, f) => ({ n: [].concat(n), d, f: f == null ? null : [].concat(f) });
  const rest = d => ev([], d);

  // ---------- Tonleiterschritte ----------
  const step = (key, start, k) => { // k Leiterschritte über start ('c4') in Dur-Tonart key
    const i = LETTERS.indexOf(start[0]) + +start.at(-1) * 7 + k;
    const l = LETTERS[((i % 7) + 7) % 7];
    return l + inKey(key)[l] + Math.floor(i / 7);
  };
  const line = (key, start, degs, d, fingers) => degs.map((k, i) => ev(step(key, start, k), d, fingers[i % fingers.length]));
  const chunk = (evs, beats) => {
    const out = []; let cur = [], t = 0;
    for (const e of evs) { cur.push(e); t += e.d; if (t >= beats) { out.push(cur); cur = []; t = 0; } }
    if (cur.length) { while (t < beats) { const d = [2, 1, .5].find(x => t + x <= beats); cur.push(rest(d)); t += d; } out.push(cur); }
    return out;
  };

  // ---------- Begleitmuster ----------
  // seg: Schläge, die der Akkord dauert; c: Akkord; v: Griff rechts; b: Basslage (MIDI)
  const RF = [[1, 3, 5], [1, 2, 5], [1, 3, 5]];
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const PATTERNS = {
    block: { name: 'Lange Akkorde', hint: 'Rechts den Griff, links den Grundton. Schau schon beim Halten auf den nächsten Akkord.', level: 1,
      f: (seg, x) => ({ r: [x.R(seg)], l: [x.B(seg)] }) },
    puls: { name: 'Viertel-Puls', hint: 'Rechts gleichmässige Viertel aus lockerem Handgelenk, links liegt der Bass.', level: 2,
      f: (seg, x) => ({ r: rep(seg, () => x.R(1)), l: [x.B(seg)] }) },
    wechsel: { name: 'Bass und Nachschlag', hint: 'Links und rechts wechseln sich ab. Die linke Hand setzt die Eins.', level: 2,
      f: (seg, x) => seg === 3 ? { r: [rest(1), x.R(1), x.R(1)], l: [x.B(1), rest(1), rest(1)] }
        : { r: rep(seg, i => i % 2 ? x.R(1) : rest(1)), l: rep(seg, i => i % 2 ? rest(1) : i % 4 === 2 ? x.F(1) : x.B(1)) } },
    gebrochen: { name: 'Gebrochene Achtel', hint: 'Forme zuerst den ganzen Griff, dann spiele die Töne nacheinander.', level: 3,
      f: (seg, x) => ({ r: (seg === 3 ? [0, 1, 2, 1, 2, 1] : rep(seg * 2, i => [0, 1, 2, 1][i % 4])).map(i => x.r(i, .5)), l: [x.B(seg)] }) },
    synkope: { name: 'Pop-Synkope', hint: 'Zähle 1 und 2 und 3 und 4 und: Rechts kommt auf 1, auf „2 und“ und auf 4.', level: 4,
      f: (seg, x) => seg === 4 ? { r: [x.R(1.5), x.R(1.5), x.R(1)], l: [x.B(2), x.B(2)] } : { r: rep(seg, () => x.R(1)), l: [x.B(seg)] } },
    ballade: { name: 'Balladen-Arpeggio', hint: 'Links Grundton, Quinte, Oktave. Das Handgelenk wandert mit, der Daumen bleibt leicht.', level: 5,
      f: (seg, x) => ({ r: seg === 4 ? [x.R(2), x.R(2)] : [x.R(seg)], l: (seg === 3 ? [0, 1, 2, 1, 2, 1] : rep(seg * 2, i => [0, 1, 2, 1][i % 4])).map(i => x.a(i, .5)) }) }
  };

  // chordBars: [['C'],['G','Am']] -> Takte mit Begleitung für beide Hände
  const accompany = (chordBars, pattern, beats) => {
    let prev = null, last = null;
    return chordBars.map(syms => {
      const r = [], l = [], chords = []; let t = 0;
      if (!syms.length) syms = last ? [last] : [];
      if (!syms.length) return { r: [rest(beats)], l: [rest(beats)], chords };
      const n = syms.length, segs = n === 1 ? [beats] : beats === 3 ? [2, 1] : n === 2 ? [2, 2] : n === 3 ? [2, 1, 1] : [1, 1, 1, 1];
      syms.slice(0, segs.length).forEach((sym, i) => {
        const c = parseChord(sym), seg = segs[i]; last = sym;
        const v = voice(c.upper, prev, 57, 77); prev = v.ms;
        const b = near(c.bass, 36), oct = b + 12;
        const five = c.slash ? c.root : c.fifth, m5 = near(five, b + 1);
        const arp = [at(c.bass, b), at(five, m5), at(c.bass, oct)];
        const x = {
          R: d => ev(v.names, d, RF[v.inv]), r: (k, d) => ev(v.names[k], d, RF[v.inv][k]),
          B: d => ev(at(c.bass, b >= 48 ? b - 12 : b), d), F: d => ev(at(five, m5), d), a: (k, d) => ev(arp[k], d, [5, 2, 1][k])
        };
        const p = PATTERNS[pattern].f(seg, x);
        r.push(...p.r); l.push(...p.l); chords.push([t, sym]); t += seg;
      });
      return { r, l, chords };
    });
  };
  const chordNames = bars => [...new Set(bars.flat())].flatMap(s => parseChord(s).tones.map(t => t.name));
  const lhTriads = (chordBars, beats) => {
    let prev = null;
    return chordBars.map(s => {
      if (!s.length) return [rest(beats)];
      const seg = s.length === 1 ? [beats] : beats === 3 ? [2, 1] : [2, 2];
      return s.map((sym, i) => { const c = parseChord(sym), v = voice(c.upper, prev, 45, 59); prev = v.ms; return ev(v.names, seg[i], [[5, 3, 1], [5, 3, 1], [5, 2, 1]][v.inv]); });
    });
  };
  const lhRoots = (chordBars, beats) => chordBars.map(s => {
    if (!s.length) return [rest(beats)];
    const seg = s.length === 1 ? [beats] : beats === 3 ? [2, 1] : [2, 2];
    return s.map((sym, i) => { const c = parseChord(sym); return ev(at(c.bass, near(c.bass, 43)), seg[i]); });
  });

  // ---------- Warmups ----------
  const items = [];
  const add = o => { items.push({ ts: 4, key: 'C', tempo: 80, level: 1, ...o }); };
  const UPDOWN = [0, 1, 2, 3, 4, 3, 2, 1];
  const both = (key, rs, ls, degs, d, rf, lf, beats = 4) => {
    const r = line(key, rs, [...degs, degs[0]], d, rf), l = line(key, ls, [...degs, degs[0]], d, lf);
    r.at(-1).d = l.at(-1).d = beats; r.at(-1).f = [rf[0]]; l.at(-1).f = [lf[0]];
    return zip(chunk(r, beats), chunk(l, beats));
  };
  add({ id: 'w-fuenf-c', cat: 'warmup', title: 'Fünf Finger in C, parallel', tempo: 84, hint: 'Beide Hände spielen dasselbe im Oktavabstand. Jeder Finger bleibt auf seiner Taste liegen, bis er dran ist.',
    bars: both('C', 'c4', 'c3', [...UPDOWN, ...UPDOWN], 1, [1, 2, 3, 4, 5, 4, 3, 2], [5, 4, 3, 2, 1, 2, 3, 4]) });
  add({ id: 'w-gegen', cat: 'warmup', title: 'Gegenbewegung ab c', tempo: 84, hint: 'Beide Daumen starten in der Mitte und die Hände öffnen sich. Gleiche Finger spielen gleichzeitig.',
    bars: zip(chunk([...line('C', 'c4', [...UPDOWN, ...UPDOWN], 1, [1, 2, 3, 4, 5, 4, 3, 2]), ev('c4', 4, 1)], 4), chunk([...line('C', 'c3', [...UPDOWN, ...UPDOWN].map(x => 4 - x), 1, [1, 2, 3, 4, 5, 4, 3, 2]), ev('g3', 4, 1)], 4)) });
  add({ id: 'w-terzen', cat: 'warmup', title: 'Terzenschritte in G', key: 'G', level: 2, tempo: 80, hint: 'Aussen und innen wechseln: 1-3, 2-4, 3-5. Halte die Hand ruhig.',
    bars: both('G', 'g4', 'g3', [0, 2, 1, 3, 2, 4, 3, 1, 0, 2, 1, 3, 2, 4, 3, 1], 1, [1, 3, 2, 4, 3, 5, 4, 2], [5, 3, 4, 2, 3, 1, 2, 4]) });
  const RS = [1, 2, 3, 1, 2, 3, 4, 5], LS = [5, 4, 3, 2, 1, 3, 2, 1];
  const SC = [0, 1, 2, 3, 4, 5, 6, 7, 7, 6, 5, 4, 3, 2, 1, 0], pal = a => [...a, ...[...a].reverse()];
  const scale = (id, title, key, rs, ls, level, rf = RS, tonic = key) => add({ id, cat: 'warmup', title, key, level, tempo: 72, hint: 'Der Daumen schlüpft früh unter die Hand, damit die Leiter ohne Ruck durchläuft.',
    bars: both(key, rs, ls, SC, 1, pal(rf), pal(LS)) });
  scale('w-cdur', 'C-Dur-Tonleiter, eine Oktave', 'C', 'c4', 'c3', 2);
  scale('w-gdur', 'G-Dur-Tonleiter, eine Oktave', 'G', 'g4', 'g3', 3);
  scale('w-fdur', 'F-Dur-Tonleiter, eine Oktave', 'F', 'f4', 'f3', 3, [1, 2, 3, 4, 1, 2, 3, 4]);
  scale('w-amoll', 'a-Moll-Tonleiter, eine Oktave', 'C', 'a4', 'a3', 3);
  {
    const up = rep(7, i => [0, 2, 3, 4, 5, 4, 3, 2].map(x => x + i)).flat();
    const r = [...line('C', 'c4', up, .5, [1, 2, 3, 4, 5, 4, 3, 2]), ev('c5', 4, 1)], l = [...line('C', 'c3', up, .5, [5, 4, 3, 2, 1, 2, 3, 4]), ev('c4', 4, 5)];
    add({ id: 'w-hanon1', cat: 'warmup', title: 'Hanon Nr. 1, aufwärts', level: 3, tempo: 66, hint: 'Charles-Louis Hanon. Der Sprung am Anfang jeder Gruppe streckt die äusseren Finger. Lieber langsam und gleichmässig.', bars: zip(chunk(r, 4), chunk(l, 4)) });
  }

  // ---------- Koordination ----------
  const co = (id, level, title, hint, r, l, o = {}) => add({ id, cat: 'coord', level, title, hint, bars: zip(parse(r), parse(l)), ...o });
  co('k-bass', 1, 'Melodie über langem Bass', 'Die linke Hand spielt nur auf der Eins. Lass sie liegen, während rechts weiterläuft.',
    'c4q:1 d4q:2 e4q:3 c4q:1 | d4q:2 e4q:3 f4q:4 d4q:2 | e4q:3 f4q:4 g4h:5 | e4q:3 d4q:2 c4h:1 | g4q:5 f4q:4 e4q:3 g4q:5 | f4q:4 e4q:3 d4q:2 f4q:4 | e4q:3 d4q:2 c4q:1 e4q:3 | d4h:2 c4h:1',
    'c3w:5 | g3w:1 | c3w:5 | g3w:1 | c3w:5 | g3w:1 | c3w:5 | g3h:1 c3h:5');
  co('k-rollen', 1, 'Rollen tauschen', 'Mal führt rechts, mal links. Höre immer der Hand zu, die sich bewegt.',
    'c4q:1 e4q:3 g4q:5 e4q:3 | c4w:1 | d4q:2 f4q:4 g4q:5 f4q:4 | e4w:3 | g4q:5 e4q:3 c4q:1 e4q:3 | d4w:2 | g4q:5 f4q:4 e4q:3 d4q:2 | c4w:1',
    'c3w:5 | c3q:5 e3q:3 g3q:1 e3q:3 | g3w:1 | c3q:5 e3q:3 g3q:1 e3q:3 | c3w:5 | g3q:1 f3q:2 e3q:3 d3q:4 | g3w:1 | c3w:5');
  co('k-halbe', 2, 'Halbe gegen Viertel', 'Auf jeder Eins und Drei treffen sich beide Hände genau.',
    'e4q:3 d4q:2 c4q:1 d4q:2 | e4q:3 f4q:4 g4h:5 | f4q:4 e4q:3 d4q:2 e4q:3 | f4q:4 d4q:2 g4h:5 | e4q:3 g4q:5 f4q:4 e4q:3 | d4q:2 e4q:3 f4h:4 | e4q:3 c4q:1 d4q:2 d4q:2 | c4w:1',
    'c3h:5 g3h:1 | c3h:5 e3h:3 | d3h:4 g3h:1 | d3h:4 g3h:1 | c3h:5 g3h:1 | f3h:2 d3h:4 | e3h:3 g3h:1 | c3w:5');
  co('k-offbeat', 2, 'Links auf Zwei und Vier', 'Rechts liegt, links antwortet auf 2 und 4. Zähle laut mit.',
    'e4h:3 g4h:5 | f4h:4 d4h:2 | e4h:3 c4h:1 | d4w:2 | e4h:3 g4h:5 | f4h:4 d4h:2 | e4h:3 d4h:2 | c4w:1',
    'rq e3+g3q:3-1 rq e3+g3q:3-1 | rq d3+g3q:4-1 rq d3+g3q:4-1 | rq e3+g3q:3-1 rq e3+g3q:3-1 | rq d3+g3q:4-1 rq d3+g3q:4-1 | rq e3+g3q:3-1 rq e3+g3q:3-1 | rq d3+g3q:4-1 rq d3+g3q:4-1 | rq e3+g3q:3-1 rq d3+g3q:4-1 | c3+e3+g3w:5-3-1');
  co('k-alberti', 3, 'Alberti-Bass unter langer Melodie', 'Links wiegt das Muster tief, hoch, mittel, hoch. Übe es, bis es ohne Nachdenken läuft.',
    'g4h:5 e4h:3 | f4h:4 d4h:2 | e4h:3 c4h:1 | d4w:2 | g4h:5 e4h:3 | f4h:4 d4h:2 | e4h:3 d4h:2 | c4w:1',
    'c3e:5 g3e:1 e3e:3 g3e:1 c3e:5 g3e:1 e3e:3 g3e:1 | b2e:5 g3e:1 d3e:3 g3e:1 b2e:5 g3e:1 d3e:3 g3e:1 | c3e:5 g3e:1 e3e:3 g3e:1 c3e:5 g3e:1 e3e:3 g3e:1 | b2e:5 g3e:1 d3e:3 g3e:1 b2e:5 g3e:1 d3e:3 g3e:1 | c3e:5 g3e:1 e3e:3 g3e:1 c3e:5 g3e:1 e3e:3 g3e:1 | b2e:5 g3e:1 d3e:3 g3e:1 b2e:5 g3e:1 d3e:3 g3e:1 | c3e:5 g3e:1 e3e:3 g3e:1 b2e:5 g3e:1 d3e:3 g3e:1 | c3w:5', { tempo: 72 });
  co('k-achtel', 3, 'Achtel rechts, Viertel links', 'Zu jedem linken Ton gehören zwei rechte. Beginne langsam genug, dass nichts stockt.',
    'c4e:1 d4e:2 e4e:3 f4e:4 g4q:5 e4q:3 | f4e:4 e4e:3 d4e:2 e4e:3 f4q:4 d4q:2 | e4e:3 f4e:4 g4e:5 f4e:4 e4q:3 c4q:1 | d4e:2 c4e:1 d4e:2 e4e:3 d4h:2 | c4e:1 d4e:2 e4e:3 f4e:4 g4q:5 e4q:3 | f4e:4 e4e:3 d4e:2 e4e:3 f4q:4 d4q:2 | g4e:5 f4e:4 e4e:3 d4e:2 e4q:3 d4q:2 | c4w:1',
    'c3q:5 e3q:3 g3q:1 e3q:3 | d3q:4 f3q:2 g3q:1 f3q:2 | c3q:5 e3q:3 g3q:1 e3q:3 | g3q:1 f3q:2 e3q:3 d3q:4 | c3q:5 e3q:3 g3q:1 e3q:3 | d3q:4 f3q:2 g3q:1 f3q:2 | e3q:3 g3q:1 g3q:1 f3q:2 | c3w:5', { tempo: 69 });
  co('k-synkope', 4, 'Punktierte gegen gerade Viertel', 'Links läuft gerade durch. Rechts kommt der zweite Ton zwischen Zwei und Drei.',
    'c4q.:1 e4e:3 g4h:5 | f4q.:4 d4e:2 e4h:3 | d4q.:2 e4e:3 f4q:4 d4q:2 | e4q.:3 d4e:2 c4h:1 | g4q.:5 e4e:3 c4h:1 | f4q.:4 e4e:3 d4h:2 | e4q.:3 f4e:4 g4q:5 d4q:2 | c4w:1',
    'c3q:5 g3q:1 e3q:3 g3q:1 | d3q:4 g3q:1 e3q:3 g3q:1 | d3q:4 g3q:1 f3q:2 g3q:1 | c3q:5 g3q:1 e3q:3 g3q:1 | c3q:5 g3q:1 e3q:3 g3q:1 | d3q:4 g3q:1 f3q:2 g3q:1 | c3q:5 g3q:1 e3q:3 f3q:2 | c3w:5', { tempo: 72 });

  // ---------- Begleitungen ----------
  const PROG = { pop: ['C G Am F', 'C'], fifties: ['C Am F G', 'C'], g: ['G D Em C', 'G'], moll: ['Am F C G', 'C'], jazz: ['Dm7 G7 Cmaj7 Am7', 'C'], f: ['F C Dm Bb', 'F'] };
  const acc = (id, prog, pattern, level, tempo = 80) => {
    const [p, key] = PROG[prog], cb = [...p.split(' '), ...p.split(' ')].map(x => [x]);
    const bars = accompany([...cb, [p.split(' ')[0]]], pattern, 4);
    const x = bars.at(-1); x.r = [{ ...x.r.find(e => e.n.length === 3) ?? accompany([x.chords.map(c => c[1])], 'block', 4)[0].r[0], d: 4 }]; x.l = [{ ...x.l.find(e => e.n.length), d: 4 }];
    add({ id, cat: 'acc', level, title: `${PATTERNS[pattern].name}: ${p.split(' ').join(' ')}`, hint: PATTERNS[pattern].hint, key, tempo, bars });
  };
  acc('b-block-pop', 'pop', 'block', 1); acc('b-block-50', 'fifties', 'block', 1); acc('b-puls-pop', 'pop', 'puls', 2); acc('b-wechsel-50', 'fifties', 'wechsel', 2);
  acc('b-block-g', 'g', 'block', 2); acc('b-gebr-pop', 'pop', 'gebrochen', 3, 72); acc('b-puls-g', 'g', 'puls', 3); acc('b-gebr-moll', 'moll', 'gebrochen', 3, 72);
  acc('b-synk-pop', 'pop', 'synkope', 4, 76); acc('b-synk-g', 'g', 'synkope', 4, 76); acc('b-block-jazz', 'jazz', 'block', 4, 72); acc('b-ball-moll', 'moll', 'ballade', 5, 63); acc('b-ball-f', 'f', 'ballade', 5, 63);

  // ---------- Songs (gemeinfrei) ----------
  const SONGS = [
    { id: 'ode', title: 'Ode an die Freude', by: 'Ludwig van Beethoven', ts: 4, key: 'C', tempo: 92, lv: 1, pat: 'wechsel',
      m: 'e4q e4q f4q g4q | g4q f4q e4q d4q | c4q c4q d4q e4q | e4q. d4e d4h | e4q e4q f4q g4q | g4q f4q e4q d4q | c4q c4q d4q e4q | d4q. c4e c4h | d4q d4q e4q c4q | d4q e4e f4e e4q c4q | d4q e4e f4e e4q d4q | c4q d4q g4h | e4q e4q f4q g4q | g4q f4q e4q d4q | c4q c4q d4q e4q | d4q. c4e c4h',
      c: 'C|G|C|G|C|G|C|G C|G|G C|G|Am G|C|G|C|G C' },
    { id: 'saints', title: 'When the Saints Go Marching In', by: 'Traditional', ts: 4, key: 'C', tempo: 108, lv: 1, pat: 'puls',
      m: 'rq c4q e4q f4q | g4w | rq c4q e4q f4q | g4w | rq c4q e4q f4q | g4h e4h | c4h e4h | d4w | rq e4q e4q d4q | c4h. c4q | e4h g4q g4q | g4q f4h. | rq c4q e4q f4q | g4h e4h | c4h d4h | c4w',
      c: 'C|C|C|C|C|C|C|G|G|C|C7|F|F|C|G|C' },
    { id: 'jingle', title: 'Jingle Bells, Refrain', by: 'James Lord Pierpont', ts: 4, key: 'C', tempo: 108, lv: 2, pat: 'wechsel',
      m: 'e4q e4q e4h | e4q e4q e4h | e4q g4q c4q. d4e | e4w | f4q f4q f4q. f4e | f4q e4q e4q e4e e4e | e4q d4q d4q e4q | d4h g4h | e4q e4q e4h | e4q e4q e4h | e4q g4q c4q. d4e | e4w | f4q f4q f4q. f4e | f4q e4q e4q e4e e4e | g4q g4q f4q d4q | c4w',
      c: 'C|C|C|C|F|C|G|G|C|C|C|C|F|C|G|C' },
    { id: 'stille', title: 'Stille Nacht', by: 'Franz Xaver Gruber', ts: 3, key: 'C', tempo: 88, lv: 2, pat: 'gebrochen',
      m: 'g4q. a4e g4q | e4h. | g4q. a4e g4q | e4h. | d5h d5q | b4h. | c5h c5q | g4h. | a4h a4q | c5q. b4e a4q | g4q. a4e g4q | e4h. | a4h a4q | c5q. b4e a4q | g4q. a4e g4q | e4h. | d5h d5q | f5q. d5e b4q | c5h. | e5h. | c5q g4q e4q | g4q. f4e d4q | c4h. | c4h.',
      c: 'C|C|C|C|G|G|C|C|F|F|C|C|F|F|C|C|G|G|C|C|C|G|C|C' },
    { id: 'grace', title: 'Amazing Grace', by: 'Traditional', ts: 3, key: 'G', tempo: 80, lv: 2, pat: 'ballade',
      m: 'rh d4q | g4h b4e g4e | b4h a4q | g4h e4q | d4h d4q | g4h b4e g4e | b4h a4q | d5h. | d5h b4q | d5h b4e g4e | b4h a4q | g4h e4q | d4h d4q | g4h b4e g4e | b4h a4q | g4h.',
      c: '|G|G|C|G|G|Em|D|D|G|G7|C|G|Em|D|G' },
    { id: 'abend', title: 'Abendlicht', by: 'Pop-Stück, eigens für diese App', ts: 4, key: 'C', tempo: 84, lv: 2, pat: 'synkope',
      m: 'e4q g4q g4h | d4q g4q b4h | c5q b4q a4h | a4q g4q f4h | e4q g4q g4q a4q | b4q a4q g4h | c5q. b4e a4q g4q | f4w | c5q c5q b4q a4q | b4q. a4e g4h | a4q a4q g4q e4q | f4q g4q a4h | c5q. b4e a4q g4q | b4q a4q g4q d4q | e4q d4q c4q e4q | d4q. c4e c4h',
      c: 'C|G|Am|F|C|G|Am|F|C|G|Am|F|C|G|Am|G C' }
  ];
  const chordBars = s => s.split('|').map(x => x.trim().split(/\s+/).filter(Boolean));
  const withChords = (r, l, cb, beats) => r.map((x, i) => ({ r: x, l: l[i], chords: cb[i].map((s, k) => [k * 2, s]) }));
  for (const s of SONGS) {
    const cb = chordBars(s.c), mel = parse(s.m), base = { ts: s.ts, key: s.key, tempo: s.tempo, song: s.id, by: s.by };
    add({ ...base, id: s.id + '-bass', cat: 'song', level: s.lv, title: s.title, sub: 'Melodie mit Grundton', hint: 'Rechts singt die Melodie, links trägt mit einem Ton pro Akkord.', bars: withChords(mel, lhRoots(cb, s.ts), cb, s.ts) });
    add({ ...base, id: s.id + '-akk', cat: 'song', level: s.lv + 1, title: s.title, sub: 'Melodie mit Akkorden', hint: 'Links kommen ganze Griffe dazu. Spiele sie leiser als die Melodie.', bars: withChords(parse(s.m), lhTriads(cb, s.ts), cb, s.ts) });
    add({ ...base, id: s.id + '-begl', cat: 'song', level: s.lv + 2, title: s.title, sub: 'Begleitung zum Mitsingen', hint: PATTERNS[s.pat].hint + ' Beim Durchspielen spielt die App die Melodie dazu.', bars: accompany(cb, s.pat, s.ts), backing: mel });
  }

  // House of the Rising Sun: nur Begleitung, zum Mitsingen
  {
    const cb = chordBars('Am|C|D|F|Am|C|E|E7|Am|C|D|F|Am|E|Am|Am'), base = { cat: 'song', ts: 3, key: 'C', song: 'haus', title: 'House of the Rising Sun', by: 'Traditional' };
    add({ ...base, id: 'haus-walzer', level: 3, tempo: 108, sub: 'Bass und Nachschlag', hint: 'Zum Mitsingen. Links die Eins, rechts Zwei und Drei. In E liegt das Gis.', bars: accompany(cb, 'wechsel', 3) });
    add({ ...base, id: 'haus-gebr', level: 3, tempo: 92, sub: 'Gebrochene Akkorde', hint: 'Zum Mitsingen. Greife jeden Akkord zuerst stumm, dann lass ihn als Welle laufen.', bars: accompany(cb, 'gebrochen', 3) });
  }
  // Pachelbel, Kanon in D: vereinfachter eigener Satz
  {
    const base = { cat: 'song', ts: 4, key: 'D', tempo: 76, song: 'kanon', title: 'Kanon in D', by: 'Johann Pachelbel, vereinfacht' }, cb = chordBars(('D A|Bm F#m|G D|G A|').repeat(3) + 'D');
    const r = 'f#5h e5h | d5h c#5h | b4h a4h | b4h c#5h | d5h c#5h | b4h a4h | g4h f#4h | g4h e4h | d5q f#5q a5q g5q | f#5q d5q f#5q e5q | d5q b4q d5q a5q | g5q b5q a5q g5q | f#5w';
    const l1 = 'd3h a2h | b2h f#2h | g2h d3h | g2h a2h | ', l2 = 'd3q a3q a2q e3q | b2q f#3q f#2q c#3q | g2q d3q d3q a3q | g2q d3q a2q e3q | ';
    add({ ...base, id: 'kanon-1', level: 3, sub: 'Mit ruhigem Bass', hint: 'Der Bass wiederholt sich alle vier Takte. Kannst du ihn auswendig, bleibt der Blick bei der rechten Hand.', bars: withChords(parse(r), parse(l1.repeat(3) + 'd3w'), cb, 4) });
    add({ ...base, id: 'kanon-2', level: 4, sub: 'Mit Bass in Vierteln', hint: 'Links Grundton und Quinte in ruhigen Vierteln, rechts singt darüber.', bars: withChords(parse(r), parse(l2.repeat(3) + 'd3w'), cb, 4) });
  }
  // Bach, Präludium C-Dur BWV 846, Takte 1 bis 19: je Takt zwei Töne links, drei rechts
  {
    const H = 'c4 e4 g4 c5 e5|c4 d4 a4 d5 f5|b3 d4 g4 d5 f5|c4 e4 g4 c5 e5|c4 e4 a4 e5 a5|c4 d4 f#4 a4 d5|b3 d4 g4 d5 g5|b3 c4 e4 g4 c5|a3 c4 e4 g4 c5|d3 a3 d4 f#4 c5|g3 b3 d4 g4 b4|g3 bb3 e4 g4 c#5|f3 a3 d4 a4 d5|f3 ab3 d4 f4 b4|e3 g3 c4 g4 c5|e3 f3 a3 c4 f4|d3 f3 a3 c4 f4|g2 d3 g3 b3 f4|c3 e3 g3 c4 e4'.split('|').map(x => x.split(' '));
    const base = { cat: 'song', ts: 4, key: 'C', song: 'bach', title: 'Präludium C-Dur', by: 'Johann Sebastian Bach, BWV 846' }, whole = h => ({ r: [ev(h.slice(2), 4)], l: [ev(h.slice(0, 2), 4)], chords: [] });
    add({ ...base, id: 'bach-griffe', level: 4, tempo: 72, sub: 'Takte 1 bis 19 als Griffe', hint: 'Lerne zuerst die Griffe. Meist ändern sich von Takt zu Takt nur wenige Töne.', bars: H.map(whole) });
    const half = h => ({ r: [rest(.5), ...[2, 3, 4, 2, 3, 4].map(k => ev(h[k], .25))], l: [ev(h[0], .25), ev(h[1], .75), rest(1)] });
    add({ ...base, id: 'bach-original', level: 5, tempo: 60, sub: 'Takte 1 bis 19, fliessend', hint: 'Gleiche Griffe, jetzt als Welle: zwei Töne links, drei rechts. Lass die linken Töne unter der Welle liegen.', bars: H.map((h, i) => i === 18 ? whole(h) : { r: [...half(h).r, ...half(h).r], l: [...half(h).l, ...half(h).l], chords: [] }) });
  }
  // Satie, Gymnopédie Nr. 1, Anfang
  add({ id: 'gymno', cat: 'song', song: 'gymno', title: 'Gymnopédie Nr. 1', sub: 'Takte 1 bis 12', by: 'Erik Satie', level: 5, key: 'D', ts: 3, tempo: 72, hint: 'Links springt vom tiefen Bass zum Akkord. Schau zuerst zum Ziel, dann bewege die Hand. Schöner auf dem Roland mit Pedal.',
    bars: zip(parse('rh. | rh. | rh. | rh. | rq f#5q a5q | g5q f#5q c#5q | b4q c#5q d5q | a4h. | f#4h. | rh. | rh. | rh.'), Array.from({ length: 12 }, (_, i) => parse((i % 2 ? 'd2q a3+c#4' : 'g2q b3+d4') + (i === 8 ? 'h' : '+f#4h'))[0])) });

  // Lernweg: vom einfachsten Lied bis zu Bach und Satie
  const PATH = ['ode-bass', 'grace-bass', 'ode-akk', 'abend-bass', 'grace-akk', 'abend-akk', 'abend-begl', 'haus-walzer', 'haus-gebr', 'kanon-1', 'bach-griffe', 'kanon-2', 'bach-original', 'gymno'];
  PATH.forEach((id, i) => { items.find(x => x.id === id).path = i + 1; });

  // ---------- Blattspiel, jedes Mal neu ----------
  const sightread = (level, seed) => {
    let x = seed >>> 0 || 1; const rnd = () => (x = (x * 1664525 + 1013904223) >>> 0) / 2 ** 32, pick = a => a[Math.floor(rnd() * a.length)];
    const key = pick(level < 2 ? ['C'] : level < 4 ? ['C', 'G'] : ['C', 'G', 'F']);
    const [rs, ls] = { C: ['c4', 'c3'], G: ['g4', 'g3'], F: ['f4', 'f3'] }[key];
    const rh = level < 2 ? [[1, 1, 2], [2, 2], [2, 1, 1]] : level < 4 ? [[1, 1, 1, 1], [1, 1, 2], [2, 1, 1]] : [[1, .5, .5, 1, 1], [.5, .5, 1, 2], [1, 1, 1, 1], [1.5, .5, 2]];
    const lh = level < 3 ? [[4]] : level < 4 ? [[2, 2], [4]] : [[2, 2], [2, 1, 1]];
    let d = pick([0, 2, 4]); const bars = [];
    for (let b = 0; b < 8; b++) {
      const r = b === 7 ? [ev(step(key, rs, 0), 4, 1)] : pick(rh).map((len, i) => {
        if (b || i) { let n; do n = d + pick([-1, 1, -1, 1, 2, -2]); while (n < 0 || n > 4); d = n; }
        return ev(step(key, rs, d), len, b || i ? null : d + 1);
      });
      const l = b === 7 ? [ev(step(key, ls, 0), 4, 5)] : pick(lh).map((len, i) => {
        const want = r[0].n.length ? d % 2 ? [4, 1] : [0, 2, 4] : [0], k = i ? pick([0, 1, 2, 4]) : pick(b ? want : [0]);
        return ev(step(key, ls, k), len, b ? null : 5 - k);
      });
      bars.push({ r, l, chords: [] });
    }
    return { id: 'blatt', cat: 'read', seed, level, title: 'Blattspiel', sub: 'Jedes Mal neu', hint: 'Schau vor dem Start die Takte an: Welche Töne springen, wo wird es schneller? Dann ohne Zurückgehen spielen.', key, ts: 4, tempo: 66, bars };
  };

  const custom = o => { // {id,title,chords,ts,tempo,pattern}
    const cb = chordBars(o.chords);
    const names = chordNames(cb), first = parseChord(cb.flat()[0]);
    return { id: o.id, cat: 'own', level: PATTERNS[o.pattern].level, title: o.title, sub: PATTERNS[o.pattern].name, hint: PATTERNS[o.pattern].hint, ts: o.ts, key: guessKey(names, first.root.name), tempo: o.tempo, bars: accompany(cb, o.pattern, o.ts), def: o };
  };
  // Eingabe prüfen: '|' trennt Takte; ohne '|' gilt ein Akkord pro Takt
  const readChords = text => {
    let t = text.replace(/\n+/g, ' | ').trim();
    if (!/\|/.test(text)) t = t.split(/[\s|]+/).filter(Boolean).join(' | ');
    const bars = t.split('|').map(x => x.trim()).filter(Boolean);
    const bad = bars.flatMap(b => b.split(/\s+/)).filter(s => !parseChord(s));
    return { chords: bars.join(' | '), bad: [...new Set(bad)], count: bars.length, over: bars.filter(b => b.split(/\s+/).length > 4) };
  };

  Object.assign(KL, { items, PATH, PATTERNS, sightread, custom, readChords, accompany });
})();
