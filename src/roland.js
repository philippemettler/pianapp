// Metronom eines Roland FP-30X steuern: Tempo, Betonung, Ein und Aus.
// Das FP-30X empfängt laut Roland keine MIDI Clock (MIDI Implementation 1.00). Es versteht aber die Steuerbefehle der
// Roland-App (SysEx DT1). Roland dokumentiert sie nicht; Adressen nach github.com/aortegaCampanillas/RolandFP30xController.
(() => {
  const HEAD = [0x41, 0x10, 0, 0, 0, 0x28], sum = b => (128 - b.reduce((a, x) => a + x, 0) % 128) % 128;
  const msg = (cmd, addr, data) => [0xf0, ...HEAD, cmd, ...addr, ...data, sum([...addr, ...data]), 0xf7];
  const set = (addr, ...data) => msg(0x12, [1, 0, ...addr], data);
  const hello = () => set([3, 6], 1); // ohne diese Anmeldung ignoriert das Klavier die übrigen Befehle
  const tempo = bpm => set([3, 9], bpm >> 7, bpm & 127), sw = on => set([3, 0x1a], +on), beat = code => set([2, 0x1f], code);
  const askTempo = () => msg(0x11, [1, 0, 1, 8], [0, 0, 0, 2]);
  const readTempo = d => { const h = [0xf0, ...HEAD, 0x12, 1, 0, 1, 8]; return d.length === h.length + 4 && h.every((x, i) => d[i] === x) && sum([...d.slice(8, 14)]) === d[14] ? d[12] * 128 + d[13] : null; };

  // Kann das Klavier den Takten von..bis folgen? code: 0 ohne Betonung, 1 bis 5 für 2 bis 6 Schläge. null: Taktwechsel, die App klickt selbst.
  const grid = (piece, from, to) => {
    const p = KL.pulse(piece.bars[from]), lens = [piece.ts, ...piece.bars.slice(from, to + 1).map(b => b.ts ?? piece.ts)].map(x => x / p);
    if (piece.bars.slice(from, to + 1).some(b => KL.pulse(b) !== p) || lens.some(n => Math.abs(n - Math.round(n)) > 1e-6)) return null;
    const n = Math.round(lens[0]); return { code: lens.every(x => Math.round(x) === n) && n >= 2 && n <= 6 ? n - 1 : 0 };
  };

  const GAP = 20; let next = 0, want = null, until = 0;
  const R = KL.roland = { enabled: false, running: false, reply: null, onreply() {}, grid, bytes: { hello, tempo, sw, beat, askTempo, readTempo },
    get on() { return R.enabled && KL.midiIn.sysexOk && !!KL.midiIn.out; },
    connect() { if (!R.on) return; R.reply = null; next = 0; R.running = false; for (const ms of [0, 150, 450]) setTimeout(() => R.on && !R.running && (send(hello()), want && push()), ms); }, // über Bluetooth kann die erste Anmeldung verloren gehen
    set(bpm, code) { want = [Math.min(500, Math.max(10, bpm)), code]; if (R.on) push(); },
    prepare() { send(hello()); send(sw(false)); push(false); },
    start(at) { R.running = true; until = at; send(sw(true), at); },
    stop(at = performance.now()) { if (!R.running) return; R.running = false; send(sw(false), Math.max(at, until + GAP)); },
    receive(d) { const t = readTempo(d); if (t !== null) { R.reply = t; R.onreply(); } }
  };
  // Zwischen zwei Befehlen etwas Abstand; Start und Stopp tragen ihren genauen Zeitpunkt
  const send = (bytes, at) => { const now = performance.now(); if (at === undefined) { at = Math.max(now, next); next = at + GAP; } try { KL.midiIn.out?.send(bytes, at); } catch { /* gerade abgezogen */ } };
  const push = (ask = true) => { send(tempo(want[0])); send(beat(want[1])); if (ask) send(askTempo()); };
  globalThis.addEventListener?.('pagehide', () => R.stop());
})();
