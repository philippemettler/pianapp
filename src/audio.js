// Klavierklang (Samples), Metronom und gemeinsame Uhr für Ton und MIDI.
(() => {
  let ctx, master, user, app, buffers = null, loading;
  const voices = new Map(); let pedal = false; const sustained = new Set();
  const audio = KL.audio = {
    sound: true, volume: 0.8,
    get ready() { return !!buffers && ctx?.state === 'running'; },
    get ctx() { return ctx; },
    async start() { // nur nach Klick oder Taste möglich
      if (!ctx) {
        ctx = new AudioContext({ latencyHint: 'interactive' });
        master = ctx.createDynamicsCompressor(); master.threshold.value = -10; master.ratio.value = 6; master.attack.value = 0.002; master.connect(ctx.destination);
        user = ctx.createGain(); app = ctx.createGain(); user.connect(master); app.connect(master); app.gain.value = 0.6;
        audio.setVolume(audio.volume);
        loading = Promise.all(Object.entries(KL.SAMPLES).map(async ([m, b64]) => {
          const buf = await ctx.decodeAudioData(Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer), d = buf.getChannelData(0);
          let i = 0; while (i < d.length && Math.abs(d[i]) < 0.003) i++; // Stille am Anfang überspringen, sonst reagiert der Ton träge
          return [+m, { buf, off: Math.max(0, i / buf.sampleRate - 0.001) }];
        })).then(x => { buffers = new Map(x); });
      }
      if (ctx.state !== 'running') await ctx.resume();
      await loading;
    },
    setVolume(v) { audio.volume = v; if (user) user.gain.value = v * 1.6; },
    // Zeitpunkt (performance.now) -> Zeit des gerade hörbaren Tons
    heard(perf = performance.now()) {
      const o = ctx.getOutputTimestamp?.();
      if (o && o.contextTime > 0 && Math.abs(performance.now() - o.performanceTime) < 1000) return o.contextTime + (perf - o.performanceTime) / 1000;
      return ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0) + (perf - performance.now()) / 1000;
    }
  };
  const play = (m, vel, when, dest) => {
    if (!buffers) return null;
    let near = 36; for (const k of buffers.keys()) if (Math.abs(k - m) < Math.abs(near - m)) near = k;
    const s = ctx.createBufferSource(), g = ctx.createGain(), { buf, off } = buffers.get(near);
    s.buffer = buf; s.playbackRate.value = 2 ** ((m - near) / 12); g.gain.value = (vel / 127) ** 1.4 * 1.3;
    s.connect(g).connect(dest); s.start(when, off); return { s, g };
  };
  const release = (v, t) => { v.g.gain.setTargetAtTime(0, t, 0.07); v.s.stop(t + 0.6); };
  audio.on = (m, vel = 90) => { if (!audio.sound || !audio.ready) return; audio.cut(m); const v = play(m, vel, 0, user); if (v) voices.set(m, v); };
  audio.cut = m => { const v = voices.get(m); if (v) { release(v, ctx.currentTime); voices.delete(m); } sustained.delete(m); };
  audio.off = m => { if (pedal) sustained.add(m); else audio.cut(m); };
  audio.pedal = on => { pedal = on; if (!on) [...sustained].forEach(audio.cut); };
  // Von der App gespielte Töne
  let queued = [];
  audio.note = (m, vel, when, dur) => { const v = play(m, vel, when, app); if (!v) return; release(v, when + dur); queued.push(v); if (queued.length > 200) queued = queued.slice(-100); };
  audio.click = (when, strong) => {
    // Die Eins klingt als helles Glöckchen, die übrigen Schläge als kurzes, tieferes Klopfen
    for (const [hz, vol, len] of strong ? [[2093, .5, .16], [4186, .2, .09]] : [[880, .5, .045]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz;
      g.gain.setValueAtTime(vol, when); g.gain.exponentialRampToValueAtTime(.001, when + len);
      o.connect(g).connect(master); o.start(when); o.stop(when + len + .01); queued.push({ s: o, g });
    }
  };
  audio.hush = () => { queued.forEach(v => { try { v.s.stop(); } catch { /* schon beendet */ } }); queued = []; };
})();
