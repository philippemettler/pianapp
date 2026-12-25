// Fotos der Noten: liegen in IndexedDB statt im localStorage, weil sie dafür zu gross sind. Nur die Unterricht-Version nutzt das.
// Ein Eintrag pro Stück: Schlüssel „Profil/Stück“, Wert ist die Liste der Seiten als JPEG.
(() => {
  let db = null;
  const open = () => db ??= new Promise((ok, no) => { const r = indexedDB.open('unterricht', 1); r.onupgradeneeded = () => r.result.createObjectStore('fotos'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('blockiert')); }).catch(e => { db = null; throw e; });
  const run = async (mode, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction('fotos', mode), r = f(t.objectStore('fotos')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); };
  const get = key => run('readonly', s => s.get(key)).then(x => x || [], () => []);
  const put = (key, pages) => run('readwrite', s => s.put(pages, key)).then(() => { navigator.storage?.persist?.().catch(() => {}); return true; }, () => false);
  const del = key => run('readwrite', s => s.delete(key)).catch(() => {});
  const drop = profile => run('readwrite', s => s.delete(IDBKeyRange.bound(profile + '/', profile + '/\uffff'))).catch(() => {});
  // Verkleinern spart Platz; 2400 Pixel genügen zum Lesen und zum Auslesen
  const shrink = async file => {
    let b; try { b = await createImageBitmap(file); } catch { throw Object.assign(new Error('Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.'), { user: true }); }
    const k = Math.min(1, 2400 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(b, 0, 0, c.width, c.height); b.close();
    return new Promise((ok, no) => c.toBlob(x => x ? ok(x) : no(new Error('Bild')), 'image/jpeg', .88));
  };
  KL.shots = { get, put, del, drop, shrink };
})();
