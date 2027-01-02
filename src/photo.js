// Noten aus Fotos lesen, nur in der Webversion. Die Arbeit macht ein eigenständiges Programm in docs/unterricht/notenleser/
// (homr-ts, unverändert), das im Hintergrund auf dem Gerät läuft. Hier steht nur der Aufruf; das Ergebnis ist MusicXML pro Seite.
(() => {
  const BASE = window.UNTERRICHT ? 'notenleser/' : 'unterricht/notenleser/', MB = 158; // Grösse der drei Modelle
  const ready = !!(window.PWA && window.Worker && window.WebAssembly && window.caches), fail = m => { throw Object.assign(new Error(m), { user: true }); };
  let stop = () => {};
  const loaded = async () => { try { return (await caches.keys()).some(k => k.startsWith('beatscribe-homr-models')); } catch { return false; } };
  const read = async (pages, say, signal, plain) => {
    stop(); const url = new URL(BASE, location.href).href, w = new Worker(BASE + 'homr-ts.worker.js', { type: 'module' }); let onmsg = () => {}, no;
    const broken = new Promise((_, n) => { no = n; }); broken.catch(() => {});
    const end = () => { w.terminate(); no(new Error('abgebrochen')); if (stop === end) stop = () => {}; }; stop = end; signal?.addEventListener('abort', end);
    w.onerror = () => no(new Error('Notenleser')); w.onmessage = e => onmsg(e.data);
    const ask = (msg, f) => Promise.race([broken, new Promise((ok, bad) => { onmsg = m => { try { const r = f(m); if (r !== undefined) ok(r); } catch (e) { bad(e); } }; w.postMessage(msg); })]);
    try {
      say('Notenleser wird vorbereitet …'); const got = {};
      await ask({ type: 'init', modelBaseUrl: url + 'modelle/', wasmPaths: url + 'ort/', numThreads: Math.min(4, navigator.hardwareConcurrency || 1), forceWasm: true }, m => {
        if (m.type === 'download' && !m.fromCache) { got[m.model] = m.loaded; say(`Notenleser wird einmalig geladen: ${Math.min(MB, Math.round(Object.values(got).reduce((a, b) => a + b, 0) / 1e6))} von ${MB} MB`); }
        if (m.type === 'session') say('Notenleser startet …');
        if (m.type === 'init-error') fail('Der Notenleser liess sich nicht laden. Prüfe die Internetverbindung und den freien Speicherplatz.');
        return m.type === 'ready' ? true : undefined;
      });
      const xml = [];
      for (const [i, blob] of pages.entries()) {
        const page = pages.length > 1 ? `Seite ${i + 1} von ${pages.length}` : 'Seite', on = p => say(`${page} wird gelesen: ${Math.round(p * 100)} %. Das kann einige Minuten dauern.`); on(0);
        xml.push(await ask({ type: 'scan', id: i, blob, title: '', keepSlursAndTies: true }, m => {
          if (m.type === 'progress') on(m.fraction);
          if (m.type === 'scan-error') fail(/^no-/.test(m.code) ? `Auf ${pages.length > 1 ? `Seite ${i + 1}` : 'dem Foto'} habe ich keine Noten erkannt. Fotografiere näher, gerade von oben und bei gutem Licht.` : 'Das Auslesen ist fehlgeschlagen.');
          return m.type === 'result' ? m.musicxml : undefined;
        }));
      }
      return KL.imports.readPhotos(xml, plain);
    } finally { signal?.removeEventListener('abort', end); end(); }
  };
  // Wortlaut nach den Lizenzbedingungen von homr und seinen Modellen
  const credit = ready ? ` Fotos lesen: Uses homr (<a href="https://github.com/liebharc/homr">https://github.com/liebharc/homr</a>), licensed under AGPL-3.0, as <a href="https://github.com/qbm5/homr-ts">homr-ts</a>. homr model weights by the homr contributors, modified by homr-ts, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/legalcode">CC BY-SA 4.0</a>. <a href="${BASE}NOTICE.md">Hinweise</a>` : '';
  KL.photo = { ready, credit, read, loaded, MB: MB + 27, stop: () => stop() };
})();
