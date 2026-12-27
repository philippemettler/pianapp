// pdf.js erst laden, wenn jemand ein PDF öffnet: liegt gepackt in der Seite, damit es auch offline geht
(() => {
  let lib = null;
  const unpack = async id => {
    const bytes = Uint8Array.from(atob(document.getElementById(id).textContent.trim()), c => c.charCodeAt(0));
    return URL.createObjectURL(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')), { headers: { 'content-type': 'text/javascript' } }).blob());
  };
  KL.pdfjs = () => lib ??= (async () => { const [a, b] = await Promise.all([unpack('pdfjs'), unpack('pdfworker')]), m = await import(a); m.GlobalWorkerOptions.workerSrc = b; return m; })().catch(e => { lib = null; throw e; });
  // Seiten eines gescannten PDFs als Bilder, höchstens MAX
  KL.pdfImages = async (u8, say, MAX = 10) => {
    const lib = await KL.pdfjs(), task = lib.getDocument({ data: u8, isEvalSupported: false }), files = [];
    try {
      const doc = await task.promise, n = Math.min(MAX, doc.numPages);
      for (let i = 1; i <= n; i++) {
        say(i, n); const p = await doc.getPage(i), v = p.getViewport({ scale: 1 }), view = p.getViewport({ scale: 2400 / Math.max(v.width, v.height) }), c = document.createElement('canvas'); c.width = Math.round(view.width); c.height = Math.round(view.height);
        await p.render({ canvasContext: c.getContext('2d'), viewport: view, background: '#fff' }).promise; files.push(await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('Bild')), 'image/jpeg', .92))); p.cleanup();
      }
      return { files, more: doc.numPages > n };
    } finally { task.destroy(); }
  };
})();
