// Noten von Hand berichtigen: Tonhöhe, Notenwert, Einsatz, neue Töne. Keine Browser-Abhängigkeiten.
// Gerechnet wird in den Spuren eines eingelesenen Stücks: Ton = [midi, on, dur, name, Stimme, Finger], Viertel = 480.
// Jede Funktion ändert die übergebene Spur und gibt den betroffenen Ton zurück, oder null, wenn im Takt kein Platz ist.
(() => {
  const Q = 480, EPS = 20, MIN = Q / 4, LET = [0, 2, 4, 5, 7, 9, 11], SHARP = [3, 0, 4, 1, 5, 2, 6]; // f c g d a e h
  const VALUES = [[4, 'Ganze'], [3, 'Punktierte Halbe'], [2, 'Halbe'], [1.5, 'Punktierte Viertel'], [1, 'Viertel'], [.75, 'Punktierte Achtel'], [.5, 'Achtel'], [1 / 3, 'Achteltriole'], [.25, 'Sechzehntel']];
  const barAt = (d, t) => { let a = 0; for (const [len, , c = 1] of d.bars) for (let i = 0; i < c; i++) { if (t < a + len - EPS) return [a, a + len]; a += len; } return [a, a]; };
  const keep = m => m >= 21 && m <= 108;
  // Tonleiterschritte innerhalb der Tonart
  const step = (m, n, key) => { const scale = LET.map(x => (x + key * 7 + 84) % 12), dir = Math.sign(n); for (let i = Math.abs(n); i; i--) { let x = m + dir; while (!scale.includes((x + 120) % 12)) x += dir; if (!keep(x)) break; m = x; } return m; };
  // Stufe im Liniensystem (c0 = 0, d0 = 1 …) mit den Vorzeichen der Tonart
  const natural = (s, key) => { const l = (s % 7 + 7) % 7, acc = key > 0 && SHARP.slice(0, key).includes(l) ? 1 : key < 0 && SHARP.slice(key).includes(l) ? -1 : 0; return 12 * (Math.floor(s / 7) + 1) + LET[l] + acc; };
  // Deutscher Tonname, in der Tonart geschrieben wie im Notenbild
  const name = (m, key) => { let p = key - 3; while ((p * 7 % 12 + 12) % 12 !== m % 12) p++; const a = Math.floor((p + 1) / 7), l = 'FCGDAEH'[p + 1 - 7 * a]; return a === -1 && l === 'H' ? 'B' : l + (a < 0 ? '♭' : '♯').repeat(Math.abs(a)); };
  const sort = l => l.sort((a, b) => a[1] - b[1]);
  const pitch = (l, n, m) => { if (!keep(m)) return null; n[0] = m; n[3] = 0; return n; };
  const voice = n => n[4] ?? 1, end = g => Math.max(...g.map(n => n[1] + n[2]));
  // Der Akkord, zu dem ein Ton gehört, und was im selben Takt in derselben Stimme danach kommt
  const around = (d, l, n) => {
    const [, stop] = barAt(d, n[1]), mine = l.filter(x => voice(x) === voice(n)), own = mine.filter(x => Math.abs(x[1] - n[1]) < EPS && Math.abs(x[2] - n[2]) < EPS), rest = [];
    for (const x of sort(mine.filter(x => x[1] >= n[1] + EPS && x[1] < stop - EPS))) { const g = rest.at(-1); if (g && x[1] - g[0][1] < EPS) g.push(x); else rest.push([x]); }
    const all = [own, ...rest], many = all.some((g, i) => i && end(all[i - 1]) > g[0][1] + EPS); // mehrstimmig: nichts verschieben
    return { own, rest, many, stop: Math.max(stop, ...rest.map(end), end(own)) };
  };
  // Folgende Töne nach hinten schieben. Pausen fangen es auf; ist der Takt voll, wird der nächste Ton kürzer.
  const push = (rest, from, stop) => {
    const plan = cut => { let t = from; return rest.map((g, i) => { const on = Math.max(g[0][1], t), len = end(g) - g[0][1] - (i ? 0 : cut); t = on + len; return { g, on, t, cut: i ? 0 : cut }; }); };
    let p = plan(0); const over = (p.at(-1)?.t ?? from) - stop;
    if (over > EPS) { if (!rest.length || Math.min(...rest[0].map(n => n[2])) - over < MIN - 1) return false; p = plan(over); if (p.at(-1).t - stop > EPS) return false; }
    for (const { g, on, cut } of p) { const by = on - g[0][1]; for (const n of g) { n[1] += by; n[2] -= cut; } } return true;
  };
  const value = (d, l, n, beats) => {
    const { own, rest, many, stop } = around(d, l, n), len = Math.round(beats * Q), was = n[1] + n[2], now = n[1] + len; if (now > stop + EPS) return null;
    if (!many) { if (now > was) { if (!push(rest, now, stop)) return null; } else { let t = was; for (const g of rest) { if (g[0][1] - t > EPS) break; t = end(g); for (const x of g) x[1] += now - was; } } }
    for (const x of own) x[2] = len; sort(l); return n;
  };
  const move = (d, l, n, beats) => {
    const { own, rest, many, stop } = around(d, l, n), by = beats * Q, [start] = barAt(d, n[1]), on = n[1] + by; if (on < start - EPS) return null;
    if (by < 0) { if (!many && l.some(x => voice(x) === voice(n) && !own.includes(x) && x[1] < n[1] - EPS && x[1] + x[2] > on + EPS)) return null; }
    else if (many ? on + n[2] > stop + EPS : !push(rest, on + n[2], stop)) return null;
    for (const x of own) x[1] += by; sort(l); return n;
  };
  // Neuer Ton ab einem Zeitpunkt: füllt eine Pause bis höchstens eine Viertel, teilt einen klingenden Ton oder kommt zum Akkord dazu
  const insert = (d, l, m, t) => {
    const [a, b] = barAt(d, t); if (!keep(m) || b <= a) return null;
    const mates = l.filter(x => Math.abs(x[1] - t) < EPS); if (mates.some(x => x[0] === m)) return null;
    const last = sort(l.filter(x => x[1] < t - EPS)).at(-1), held = l.filter(x => x[1] < t - EPS && x[1] + x[2] > t + EPS); let on = t, len, v = last ?? l[0];
    if (mates.length) [v, on, len] = [mates[0], mates[0][1], mates[0][2]];
    else {
      const next = Math.min(b, ...l.filter(x => x[1] > t + EPS).map(x => x[1])); len = Math.min(Q, next - t);
      if (held.length) { v = held[0]; len = Math.min(next, Math.max(...held.map(x => x[1] + x[2]))) - t; for (const x of held) x[2] = t - x[1]; }
    }
    if (len < EPS) return null; const n = [m, on, len, 0, v ? voice(v) : 1]; l.push(n); sort(l); return n;
  };
  // Zeitpunkt eines Tippens: bestehende Einsätze und ganze Schläge ziehen stärker an als halbe
  const snap = (d, l, t) => {
    const [a, b] = barAt(d, Math.max(0, t)), near = (c, tol) => c.filter(x => x >= a - EPS && x < b - EPS && Math.abs(x - t) <= tol).sort((x, y) => Math.abs(x - t) - Math.abs(y - t))[0], half = a + Math.round((t - a) / (Q / 2)) * Q / 2;
    return near(l.map(n => n[1]), Q * .3) ?? near([a + Math.round((t - a) / Q) * Q], Q * .3) ?? Math.max(a, Math.min(b - Q / 2, half));
  };
  // Taktart des ganzen Stücks. Waren die Takte nur zu lang gelesen und hinten leer, bleiben die Taktstriche, sonst wird neu eingeteilt. Ein Auftakt bleibt Auftakt.
  const METERS = ['2/4', '3/4', '4/4', '5/4', '2/2', '3/8', '6/8', '9/8', '12/8'];
  const meter = (d, sig) => {
    const [a, b] = sig.split('/').map(Number), N = a * 4 * Q / b, B = []; let t = 0; for (const [len, , c = 1] of d.bars) for (let i = 0; i < c; i++) { B.push([t, len]); t += len; }
    const ns = d.tracks.flatMap(x => x.n), at = on => { let i = B.length - 1; while (i && on < B[i][0] - EPS) i--; return i; }, first = Math.min(...ns.map(n => n[1])), L0 = B[0][1], shift = new Array(B.length);
    const fits = (i, off) => ns.every(n => at(n[1]) !== i || (n[1] - B[i][0] - off > -EPS && n[1] + n[2] - B[i][0] - off < N + EPS));
    const head = fits(0, 0) && L0 >= N ? 0 : fits(0, L0 - N) ? L0 - N : null;
    if (head !== null && B.every(([, len], i) => !i || len >= N && fits(i, 0))) B.forEach(([s], i) => { shift[i] = i * N - s - (i ? 0 : head); });
    else { const up = (first > EPS && first < L0 - EPS) || (B[1] && L0 < B[1][1]) ? L0 - Math.min(first, L0) : 0, by = up ? Math.ceil(up / N - .01) * N - L0 : 0; shift.fill(by); }
    const tracks = d.tracks.map(x => ({ ...x, n: x.n.map(n => [n[0], Math.max(0, n[1] + shift[at(n[1])]), ...n.slice(2)]) })), count = Math.max(1, Math.ceil(Math.max(...tracks.flatMap(x => x.n.map(n => n[1] + n[2]))) / N - .05));
    return { tracks, bars: [[N, sig, count]], chords: (d.chords || []).map(([t, c]) => [Math.max(0, t + shift[at(t)]), c]), from: 0, to: count - 1 };
  };
  // ---------- Takt für Takt: Die Taktstriche auf dem Foto geben die Takte vor ----------
  // from[j] ist der gelesene Takt für den j-ten Takt auf dem Foto, null für keinen
  const remap = (d, from, sig) => {
    const [a, b] = sig.split('/').map(Number), N = a * 4 * Q / b, B = []; let t = 0; for (const [len, , c = 1] of d.bars) for (let i = 0; i < c; i++) { B.push([t, len]); t += len; }
    const tracks = d.tracks.map(x => ({ ...x, n: from.flatMap((i, j) => !B[i] ? [] : x.n.filter(n => n[1] >= B[i][0] - EPS && n[1] < B[i][0] + Math.min(N, B[i][1]) - EPS).map(n => { const on = Math.max(0, n[1] - B[i][0]), over = n[1] + n[2] - B[i][0] - B[i][1]; return [n[0], j * N + on, over > EPS && from[j + 1] === i + 1 && B[i][1] === N ? n[2] : Math.min(n[2], N - on), ...n.slice(3)]; })) }));
    return { tracks, bars: [[N, sig, from.length]], chords: (d.chords || []).flatMap(([t, c]) => from.flatMap((i, j) => B[i] && t >= B[i][0] - EPS && t < B[i][0] + Math.min(N, B[i][1]) - EPS ? [[j * N + t - B[i][0], c]] : [])), from: 0, to: from.length - 1, doubt: from.flatMap((i, j) => B[i] && (d.doubt || []).includes(i + 1) ? [j + 1] : []) };
  };
  const stepOf = (m, key) => { for (let s = Math.floor(m / 12 - 1) * 7 - 1; s < m; s++) if (natural(s, key) === m) return s; return null; }; // null: nicht in der Tonart
  // Andere Vorzeichen: Die Töne behalten ihren Platz auf den Linien; was ein eigenes Vorzeichen hatte, bleibt
  const rekey = (l, was, key) => l.map(n => { const s = stepOf(n[0], was), m = s === null ? n[0] : natural(s, key); return m === n[0] ? [...n] : [m, n[1], n[2], 0, ...n.slice(4)]; });
  // Anderer Schlüssel: gleicher Platz auf den Linien, zwölf Stufen tiefer oder höher
  const reclef = (l, by, key) => l.map(n => { let s = stepOf(n[0], key), off = 0; if (s === null) { s = stepOf(n[0] - 1, key); off = 1; } if (s === null) return [...n]; const m = natural(s + by, key) + off; return keep(m) ? [m, n[1], n[2], 0, ...n.slice(4)] : [...n]; });
  // Erster Takt: Töne ans Ende rücken (Auftakt) oder an den Anfang
  const upbeat = (d, on) => { const N = d.bars[0][0], ns = d.tracks.flatMap(x => x.n.filter(n => n[1] < N - EPS)); if (!ns.length) return d.tracks; const by = on ? N - Math.max(...ns.map(n => n[1] + n[2])) : -Math.min(...ns.map(n => n[1])); return d.tracks.map(x => ({ ...x, n: x.n.map(n => n[1] < N - EPS && Math.abs(by) > EPS && n[1] + by >= 0 ? [n[0], n[1] + by, ...n.slice(2)] : n) })); };
  KL.edit = { VALUES, METERS, meter, remap, rekey, reclef, upbeat, name, step, natural, pitch, value, move, insert, snap };
})();
