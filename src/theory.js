// Tonnamen, Akkorde, Dauern. Keine Browser-Abhängigkeiten.
(() => {
  const KL = globalThis.KL = globalThis.KL || {};
  const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  const PC = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const ACC = { '': 0, '#': 1, b: -1, '##': 2, bb: -2 };

  // 'f#4' -> 66 (c4 = 60)
  const midi = n => {
    const m = /^([a-g])(##|bb|#|b)?(\d)$/.exec(n);
    if (!m) throw new Error('Ungültiger Ton: ' + n);
    return PC[m[1]] + ACC[m[2] || ''] + (+m[3] + 1) * 12;
  };

  // Deutsche Namen für die Tastatur
  const DE = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B', 'H'];
  const deName = m => DE[m % 12];

  const DUR = { 4: 'w', 3: 'h.', 2: 'h', 1.5: 'q.', 1: 'q', 0.75: 'e.', 0.5: 'e', 0.25: 's' };
  const BEATS = Object.fromEntries(Object.entries(DUR).map(([b, d]) => [d, +b]));

  // Akkordqualität -> [Halbtöne, Buchstabenabstand]
  const Q = {
    '': [[0, 0], [4, 2], [7, 4]], m: [[0, 0], [3, 2], [7, 4]],
    7: [[0, 0], [4, 2], [7, 4], [10, 6]], maj7: [[0, 0], [4, 2], [7, 4], [11, 6]], m7: [[0, 0], [3, 2], [7, 4], [10, 6]],
    sus2: [[0, 0], [2, 1], [7, 4]], sus4: [[0, 0], [5, 3], [7, 4]], dim: [[0, 0], [3, 2], [6, 4]], aug: [[0, 0], [4, 2], [8, 4]],
    6: [[0, 0], [4, 2], [9, 5]], m6: [[0, 0], [3, 2], [9, 5]], add9: [[0, 0], [4, 2], [7, 4], [2, 1]],
    '7sus4': [[0, 0], [5, 3], [7, 4], [10, 6]], m7b5: [[0, 0], [3, 2], [6, 4], [10, 6]]
  };
  const ALIAS = { M7: 'maj7', j7: 'maj7', min: 'm', '-': 'm', maj: '', sus: 'sus4', min7: 'm7', '-7': 'm7', '+': 'aug', '°': 'dim', o: 'dim', 2: 'sus2', 4: 'sus4', 9: '7', m9: 'm7', maj9: 'maj7', 5: '' };

  const spell = (letter, acc, [semi, steps]) => {
    const pc = (PC[letter] + acc + semi + 24) % 12;
    const l = LETTERS[(LETTERS.indexOf(letter) + steps) % 7];
    let d = (pc - PC[l] + 18) % 12 - 6;
    if (Math.abs(d) > 1) { // Doppelvorzeichen vermeiden
      const s = ['c', 'c#', 'd', 'eb', 'e', 'f', 'f#', 'g', 'ab', 'a', 'bb', 'b'][pc];
      return { name: s, pc };
    }
    return { name: l + (d === 1 ? '#' : d === -1 ? 'b' : ''), pc };
  };

  const parseChord = sym => {
    const m = /^([A-Ha-h])(#|♯|b|♭)?([^/]*)(?:\/([A-Ha-h])(#|♯|b|♭)?)?$/.exec(sym.trim());
    if (!m) return null;
    const L = x => x.toLowerCase().replace('h', 'b'), A = a => a === '#' || a === '♯' ? 1 : a ? -1 : 0;
    let q = m[3].trim(); if (!(q in Q)) q = q in ALIAS ? ALIAS[q] : null;
    if (q === null) return null;
    const l = L(m[1]), a = A(m[2]);
    const tones = Q[q].map(x => spell(l, a, x));
    const bass = m[4] ? spell(L(m[4]), A(m[5]), [0, 0]) : tones[0];
    return { sym: sym.trim(), root: tones[0], fifth: tones[2], bass, slash: !!m[4], tones, upper: tones.length > 3 ? tones.slice(1) : tones };
  };

  // Ton mit Schreibweise in die Lage der MIDI-Nummer setzen
  const at = (tone, m) => {
    const l = tone.name[0], acc = tone.name.slice(1);
    const oct = Math.round((m - PC[l] - ACC[acc]) / 12) - 1;
    return l + acc + oct;
  };
  const near = (tone, lo) => lo + ((tone.pc - lo) % 12 + 12) % 12; // tiefster Ton >= lo

  // Engste Umkehrung nahe an `prev` (Array von MIDI) oder an der Mitte
  const voice = (tones, prev, lo, hi) => {
    const target = prev ? prev.reduce((a, b) => a + b) / prev.length : (lo + hi) / 2;
    let best;
    for (let inv = 0; inv < tones.length; inv++) for (let base = near(tones[inv], lo); base <= hi; base += 12) {
      const ms = [base];
      for (let k = 1; k < tones.length; k++) ms.push(near(tones[(inv + k) % tones.length], ms[k - 1] + 1));
      if (ms.at(-1) > hi) continue;
      const cost = prev ? ms.reduce((s, x, i) => s + Math.abs(x - (prev[i] ?? target)), 0) : Math.abs(ms.reduce((a, b) => a + b) / ms.length - target) + inv * 0.6;
      if (!best || cost < best.cost) best = { cost, ms, inv, names: ms.map((x, k) => at(tones[(inv + k) % tones.length], x)) };
    }
    return best;
  };

  // Tonart mit den wenigsten Vorzeichen für die gegebenen Tonnamen
  const KEYS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5 };
  const inKey = k => {
    const s = Object.fromEntries(LETTERS.map(l => [l, '']));
    'fcgdaeb'.slice(0, Math.max(0, KEYS[k])).split('').forEach(l => s[l] = '#');
    'beadgcf'.slice(0, Math.max(0, -KEYS[k])).split('').forEach(l => s[l] = 'b');
    return s;
  };
  const guessKey = (names, hint) => Object.keys(KEYS).map(k => {
    const s = inKey(k);
    return [names.filter(n => s[n[0]] !== n.slice(1)).length * 10 + Math.abs(KEYS[k]) - (k.toLowerCase() === hint ? 2.5 : 0), k];
  }).sort((a, b) => a[0] - b[0])[0][1];

  Object.assign(KL, { midi, deName, DUR, BEATS, parseChord, voice, near, at, guessKey, inKey, LETTERS });
})();
