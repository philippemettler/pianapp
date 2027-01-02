// Fotos der Noten: liegen in IndexedDB statt im localStorage, weil sie dafür zu gross sind. Beide Versionen haben eine eigene Ablage, weil sie sich die Adresse teilen.
// Ein Eintrag pro Stück: Schlüssel „Profil/Stück“, Wert ist die Liste der Seiten als JPEG.
(() => {
  let db = null;
  const open = () => db ??= new Promise((ok, no) => { const r = indexedDB.open(window.UNTERRICHT ? 'unterricht' : 'klavierstunde', 1); r.onupgradeneeded = () => r.result.createObjectStore('fotos'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blockiert')); }).catch(e => { db = null; throw e; });
  const run = async (mode, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction('fotos', mode), r = f(t.objectStore('fotos')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); };
  const get = key => run('readonly', s => s.get(key)).then(x => x || [], () => []);
  const put = (key, pages) => run('readwrite', s => s.put(pages, key)).then(() => { navigator.storage?.persist?.().catch(() => {}); return true; }, () => false);
  const del = key => run('readwrite', s => s.delete(key)).catch(() => {});
  const drop = profile => run('readwrite', s => s.delete(IDBKeyRange.bound(profile + '/', profile + '/\uffff'))).catch(() => {});
  // Verkleinern spart Platz; 2400 Pixel genügen zum Lesen und zum Auslesen. Dabei drehen (Viertel im Uhrzeigersinn) und zuschneiden
  // (links, oben, rechts, unten als Anteil des gedrehten Bildes). Gerechnet wird immer ab dem Original, damit ein Ausschnitt scharf bleibt.
  const from = new WeakMap();
  const shrink = async (file, turn = 0, crop = [0, 0, 1, 1]) => {
    let b; try { b = await createImageBitmap(file); } catch { throw Object.assign(new Error('Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.'), { user: true }); }
    const side = turn % 2, W = side ? b.height : b.width, H = side ? b.width : b.height, w = W * (crop[2] - crop[0]), h = H * (crop[3] - crop[1]), k = Math.min(1, 2400 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.scale(k, k); g.translate(W / 2 - crop[0] * W, H / 2 - crop[1] * H); g.rotate(turn * Math.PI / 2); g.drawImage(b, -b.width / 2, -b.height / 2); b.close();
    const out = await new Promise((ok, no) => c.toBlob(x => x ? ok(x) : no(new Error('Bild')), 'image/jpeg', .88)); from.set(out, { file, turn, crop }); return out;
  };
  const origin = b => from.get(b) || { file: b, turn: 0, crop: [0, 0, 1, 1] };
  // Neues Foto: von selbst aufrecht stellen
  const add = async file => { const b = await shrink(file); let t = 0; try { t = (await KL.circles.upright(b)).turn; } catch { /* dann bleibt es, wie es ist */ } return t ? shrink(file, t) : b; };
  // Farbige Handnotizen ausblenden, nur fürs Lesen: Was deutlich farbiger ist als das Papier rundum und nicht fast schwarz, bekommt dessen Farbe.
  const plain = async blob => {
    const b = await createImageBitmap(blob), W = b.width, H = b.height, w = Math.max(1, W >> 3), h = Math.max(1, H >> 3), cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; return [c, g]; };
    const [c, g] = cv(W, H), [s, q] = cv(w, h), [p, o] = cv(W, H); g.drawImage(b, 0, 0); q.drawImage(b, 0, 0, w, h); b.close();
    const im = q.getImageData(0, 0, w, h), sweep = (a, n, m, dx, dy, r, max) => { const out = new Float32Array(a.length); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { let v = 0, c = 0; for (let t = -r; t <= r; t++) { const e = i + t; if (e < 0 || e >= n) continue; const x = a[(j * dy + e * dx) * 3 + k]; if (max) v = Math.max(v, x); else { v += x; c++; } } out[(j * dy + i * dx) * 3 + k] = max ? v : v / c; } return out; };
    let a = new Float32Array(w * h * 3); for (let i = 0; i < w * h; i++) for (let k = 0; k < 3; k++) a[i * 3 + k] = im.data[i * 4 + k];
    for (const [r, max] of [[4, true], [6, false], [6, false]]) a = sweep(sweep(a, w, h, 1, w, r, max), h, w, w, 1, r, max); // Papier: hellster Wert der Umgebung, geglättet
    for (let i = 0; i < w * h; i++) { for (let k = 0; k < 3; k++) im.data[i * 4 + k] = a[i * 3 + k]; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); o.drawImage(s, 0, 0, W, H);
    const D = g.getImageData(0, 0, W, H), d = D.data, P = o.getImageData(0, 0, W, H).data, hi = new Float32Array(W * H), sat = new Float32Array(W * H), mask = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) { let x = 0, n = 9; for (let k = 0; k < 3; k++) { const v = Math.min(1.1, d[i * 4 + k] / Math.max(20, P[i * 4 + k])); if (v > x) x = v; if (v < n) n = v; } hi[i] = x; sat[i] = x - n; }
    // Rund um einen Strich auch dessen blassen Rand mitnehmen, sonst bleibt ein Umriss stehen, den der Leser für einen Taktstrich hält
    for (let y = 4; y < H - 4; y++) for (let x = 4; x < W - 4; x++) if (sat[y * W + x] > .16) for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) { const j = (y + b) * W + x + a; if (hi[j] > .42 && (sat[j] > .06 || Math.abs(a) < 2 && Math.abs(b) < 2)) mask[j] = 1; }
    for (let i = 0; i < W * H; i++) if (mask[i]) for (let k = 0; k < 3; k++) d[i * 4 + k] = P[i * 4 + k];
    g.putImageData(D, 0, 0); return new Promise((ok, no) => c.toBlob(x => x ? ok(x) : no(new Error('Bild')), 'image/jpeg', .92));
  };
  KL.shots = { get, put, del, drop, shrink, add, origin, plain };
})();
