// pdf.js erst laden, wenn jemand ein PDF öffnet: liegt gepackt in der Seite, damit es auch offline geht
(() => {
  let lib = null;
  const unpack = async id => {
    const bytes = Uint8Array.from(atob(document.getElementById(id).textContent.trim()), c => c.charCodeAt(0));
    return URL.createObjectURL(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')), { headers: { 'content-type': 'text/javascript' } }).blob());
  };
  KL.pdfjs = () => lib ??= (async () => { const [a, b] = await Promise.all([unpack('pdfjs'), unpack('pdfworker')]), m = await import(a); m.GlobalWorkerOptions.workerSrc = b; return m; })().catch(e => { lib = null; throw e; });
})();
