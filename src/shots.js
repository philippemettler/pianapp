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
  KL.shots = { get, put, del, drop, shrink, add, origin };
})();
