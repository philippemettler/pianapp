// MIDI-Eingang mit Hotplug. Meldet Anschläge über KL.midiIn.onnote(note, velocity, zeit).
(() => {
  const M = KL.midiIn = { access: null, choice: 'auto', octave: 0, state: 'idle', names: [], error: '', onnote() {}, onpedal() {}, onstate() {} };
  const supported = 'requestMIDIAccess' in navigator;
  // Steuerports (DAW, Mackie, HUI) senden keine Klaviertöne
  const control = n => /daw|mackie|hui|\bctrl\b|\bext\b/i.test(n);
  const handle = e => {
    const [st, a, b] = e.data, cmd = st & 0xf0;
    if (cmd === 0x90 || cmd === 0x80) { const n = a + 12 * M.octave; if (n >= 0 && n < 128) M.onnote(n, cmd === 0x90 ? b : 0, e.timeStamp || performance.now()); }
    else if (cmd === 0xb0 && a === 64) M.onpedal(b >= 64);
  };
  const wire = async () => {
    const all = [...M.access.inputs.values()].filter(i => i.state !== 'disconnected' && !/midi through/i.test(i.name));
    const main = all.filter(i => !control(i.name)), use = M.choice === 'auto' ? (main.length ? main : all) : all.filter(i => i.name === M.choice);
    M.all = all.map(i => i.name); M.error = ''; const ok = [];
    for (const i of all) if (!use.includes(i)) i.onmidimessage = null;
    for (const i of use) { try { await i.open?.(); i.onmidimessage = handle; ok.push(i.name); } catch { M.error = `„${i.name}“ ist belegt. Schliesse andere Musikprogramme wie Komplete Kontrol oder deine DAW und verbinde neu.`; } }
    M.names = ok; M.state = ok.length ? 'on' : M.error ? 'busy' : 'none'; M.onstate();
  };
  M.rewire = () => M.access && wire();
  M.connect = async () => {
    if (!supported) { M.state = 'unsupported'; return M.onstate(); }
    try {
      M.access ??= await navigator.requestMIDIAccess(); let t;
      M.access.onstatechange = e => { if (e.port?.type === 'input') { clearTimeout(t); t = setTimeout(wire, 150); } };
      await wire();
    } catch (e) { M.access = null; M.state = e.name === 'InvalidStateError' || e.name === 'NotSupportedError' ? 'system' : 'denied'; M.onstate(); }
  };
  M.auto = async () => {
    if (!supported) return M.connect();
    try { if ((await navigator.permissions.query({ name: 'midi' })).state === 'granted') await M.connect(); } catch { /* Browser kennt die Abfrage nicht: Knopf genügt */ }
  };
})();
