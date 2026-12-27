// Noten aus Fotos lesen. Noch ohne Leser: Fotos werden nur angezeigt.
(() => { KL.photo = { ready: false, credit: '', read: async () => { throw new Error('kein Leser'); }, stop() {} }; })();
