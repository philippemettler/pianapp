// Zeichnet ein Blatt mit Kreisnoten als „Foto“ (Bildpunkte wie ImageData). Eigene Töne, kein fremdes Notenblatt.
// Ein Takt ist eine Liste von [Stufe, Kreuz, farbig]; Stufe 0 ist die unterste Linie, eine Liste als Stufe ist ein Zweiklang.
const X = s => [s, 1], O = s => [s, 0], B = s => [s, 1, 1];
const SONG = [[[X(3), X(3), X(3), O(3)], [X(3), X(5), X(1), X(2)], [X(3), O(3), O(3), O(3)]], [[B(4), B(4), B(4), B(4)], [X(5), X(5), B(4), X(2)], [X(1), O(1), O(1)]]];
const HUES = [[220, 60, 60], [235, 140, 50], [225, 200, 40], [70, 170, 80], [60, 130, 220], [130, 80, 190], [220, 90, 160]];
const draw = (song, { rot = 0, persp = 0, shade = 0, noise = 5, scale = 1, style = 'grau' }) => {
  const W = Math.round(1200 * scale), H = Math.round(1600 * scale), data = new Uint8ClampedArray(W * H * 4), a = rot * Math.PI / 180; let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5;
  const G = 48, x0 = 120, x1 = 1080, top = i => 300 + i * 420, bars = r => Math.max(1, r.length), notes = [];
  song.forEach((r, i) => r.forEach((b, j) => b.forEach((n, k) => { const w = (x1 - x0) / bars(r); for (const s of [n[0]].flat()) notes.push({ x: x0 + w * (j + (k + .55) / Math.max(3, b.length + (b.length === 3 && r[0].length === 4))), y: top(i) + 4 * G - s * G / 2, s, on: n[1], c: n[2] }); })));
  const at = (x, y) => { // Farbe des Blattes an einer Stelle
    let c = [236, 234, 230]; if (y < 240 && y > 120) { const q = Math.floor(x / 26) * 7919 % 11; if (q < 5 && Math.abs((x % 26) - 13 + (y % 40 - 20) * (q - 2) / 3) < 2.5) return [60, 60, 70]; }
    const n = notes.find(n => (x - n.x) ** 2 + (y - n.y) ** 2 < 29 ** 2), d = n && Math.hypot(x - n.x, y - n.y), u = n && Math.abs(x - n.x), v = n && Math.abs(y - n.y);
    let line = false; song.forEach((r, i) => { const t = top(i); if (x > x0 - 2 && x < x1 + 2 && y > t - 2 && y < t + 4 * G + 2) { if (Math.abs((y - t + G / 2) % G - G / 2) < 1.7) line = true; const w = (x1 - x0) / bars(r); if (Math.abs((x - x0 + w / 2) % w - w / 2) < 1.7) line = true; } });
    if (n && style === 'hohl') { if (d < 23 && d > 19.5) return [40, 40, 45]; return line ? [40, 40, 45] : c; }
    if (n && d < 22) { if (style === 'schwarz') return [35, 35, 38]; if (style === 'bunt') return HUES[n.s % 7]; if (n.on && u < 15 && v < 15) return Math.abs(u - v) < 2.8 ? [40, 45, 120] : [240, 240, 238]; return [165, 165, 165]; }
    if (n && n.c && style === 'grau') return [250, 160, 100];
    return line ? [40, 40, 45] : c;
  };
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const dx = px / scale - 600, dy = py / scale - 800, k = 1 + persp * dy / 800, x = 600 + (dx * Math.cos(a) + dy * Math.sin(a)) * k, y = 800 + (-dx * Math.sin(a) + dy * Math.cos(a)) * (1 + persp * dy / 1600);
    const p = [0, 0, 0]; for (const [ox, oy] of [[-.25, -.25], [.25, .25]]) at(x + ox / scale, y + oy / scale).forEach((v, i) => { p[i] += v / 2; });
    const l = 1 - shade * (px / W * .7 + py / H * .3), i = (py * W + px) * 4; for (let c = 0; c < 3; c++) data[i + c] = p[c] * l * [1, .97, .9][c] + rnd() * noise * 2; data[i + 3] = 255;
  }
  return { data, width: W, height: H };
};
module.exports = { SONG, draw };
