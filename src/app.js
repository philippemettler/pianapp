(() => {
  const { items, PATTERNS, STAGES, PASS, PLAN, flatten, select, starts, stageFor, stageAt, rampStart, rampNext, Wait, Play, weakSpot, midiIn: MI, roland: R, audio } = KL;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const main = $('#main');
  const U = !!window.UNTERRICHT; // Version für die Klavierstunde: nur die hochgeladenen Stücke, keine Lektionen und Stufen
  if (window.PWA && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  // Der Service Worker schaltet mehrere Rechenkerne für den Notenleser frei. Das gilt erst nach einmal Neuladen, solange noch niemand etwas angetippt hat, stört das nicht.
  let used = false; for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { used = true; }, { once: true, capture: true });
  if (window.PWA && !window.crossOriginIsolated && navigator.serviceWorker) navigator.serviceWorker.addEventListener('controllerchange', () => { try { if (used || $('.practice,.form,dialog[open]') || sessionStorage.getItem((U ? 'unterricht' : 'klavierstunde') + '.kerne')) return; sessionStorage.setItem((U ? 'unterricht' : 'klavierstunde') + '.kerne', '1'); location.reload(); } catch { /* geht auch so, nur langsamer */ } });
  if (KL.profiles.setup()) return;
  const who = KL.profiles.current();
  if (!who) return KL.profiles.gate(); // nach der Wahl lädt die Seite neu
  KL.profiles.button();
  const CAT = { warmup: 'Warmup', coord: 'Beidhändig', acc: 'Begleitmuster', read: 'Blattspiel', song: 'Song', own: 'Eigener Song' };

  // ---------- Speicher ----------
  const KEY = KL.profiles.keyOf(who.id);
  const S = Object.assign({ prog: {}, log: {}, own: [], goal: {}, minutes: 30, lesson: null, readN: 0,
    set: { volume: .8, soundBy: {}, input: 'auto', octave: 0, fingers: true, lag: 0, metro: true, help: 'auto', melody: true } }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
  S.set.lag ??= 0;
  const touch = matchMedia('(pointer:coarse)').matches;
  const save = () => { if (KL.profiles.list().every(p => p.id !== who.id)) return; /* Profil gelöscht */ try { localStorage.setItem(KEY, JSON.stringify(S)); KL.sync.touch(); return true; } catch { return false; /* privates Fenster: läuft ohne Speicher weiter */ } };
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const own = () => S.own.map(o => o.tracks ? KL.imported(o) : o.photos ? { id: o.id, cat: 'own', title: o.title, sub: '', def: o, sheet: true } : KL.custom(o));
  const readLevel = () => Math.min(4, 1 + Math.floor((S.prog.blatt?.passes ?? 0) / 3));
  const getItem = id => U ? own().find(i => i.id === id) : id === 'blatt' ? KL.sightread(readLevel(), 1 + S.readN * 7919 + Math.floor(Date.now() / 1000)) : items.find(i => i.id === id) || own().find(i => i.id === id);
  const stageOf = id => S.prog[id]?.stage ?? (items.find(i => i.id === id)?.cat === 'warmup' ? 2 : 0);
  const dots = id => id === 'blatt' ? '' : `<div class="dots" role="img" aria-label="${stageOf(id)} von 6 Stufen geschafft">${STAGES.map((_, i) => `<i class="${i < stageOf(id) ? 'on' : ''}"></i>`).join('')}</div>`;
  const stageName = id => id === 'blatt' ? `Stufe ${readLevel()}` : stageOf(id) >= 6 ? 'Zur Auffrischung' : STAGES[stageOf(id)].name;

  // ---------- Klaviatur ----------
  let LO = 36, HI = 84, keyEl = {};
  const setKeys = (lo, hi) => { // 49 Tasten, bei Stücken mit mehr Umfang entsprechend breiter
    if (keyEl[lo] && lo === LO && hi === HI) return; LO = lo; HI = hi; keyEl = {}; $('#keys').replaceChildren();
    const white = m => ![1, 3, 6, 8, 10].includes(m % 12), whites = []; for (let m = LO; m <= HI; m++) if (white(m)) whites.push(m);
    const w = 100 / whites.length;
    for (let m = LO; m <= HI; m++) {
      const e = document.createElement('div'); e.className = 'k ' + (white(m) ? 'w' : 'b'); e.dataset.m = m;
      const i = whites.filter(x => x < m).length;
      e.style.cssText = white(m) ? `left:${i * w}%;width:${w}%` : `left:${i * w - w * .31}%;width:${w * .62}%`;
      keyEl[m] = e; $('#keys').append(e);
    }
  };
  setKeys(LO, HI);
  const mark = (m, cls, on = true) => keyEl[m]?.classList.toggle(cls, on);
  const label = (m, t) => { if (keyEl[m]) keyEl[m].textContent = t; };
  const resetKeys = () => { for (let m = LO; m <= HI; m++) { keyEl[m].classList.remove('hr', 'hl', 'good', 'wrong'); label(m, m % 12 === 0 ? 'C' : ''); } };
  resetKeys();

  // ---------- Eingabe ----------
  let P = null; // laufende Übung
  let preview = null; // Vorschau beim Import neu zeichnen
  const setPreview = f => { preview = f; document.body.classList.toggle('setup', !!f); };
  let lastInput = 0;
  const noteOn = (m, v, t) => { lastInput = Date.now(); mark(m, 'down'); audio.on(m, v); P?.on(m, t); };
  const noteOff = m => { mark(m, 'down', false); mark(m, 'wrong', false); audio.off(m); P?.off(m); };
  MI.onnote = (m, v, t) => v ? noteOn(m, v, t) : noteOff(m);
  MI.onpedal = on => audio.pedal(on);
  const pointers = new Map();
  $('#keys').addEventListener('pointerdown', async e => { const m = +e.target.dataset?.m; if (!m) return; const t = e.timeStamp; pointers.set(e.pointerId, m); await audio.start(); noteOn(m, 85, t); if (!pointers.has(e.pointerId)) noteOff(m); });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { const m = pointers.get(e.pointerId); if (m) { pointers.delete(e.pointerId); noteOff(m); } });
  const PCK = { KeyA: 60, KeyW: 61, KeyS: 62, KeyE: 63, KeyD: 64, KeyF: 65, KeyT: 66, KeyG: 67, KeyY: 68, KeyH: 69, KeyU: 70, KeyJ: 71, KeyK: 72 };
  const typing = e => e.target.closest?.('input,textarea,select,dialog') || e.ctrlKey || e.metaKey || e.altKey;
  addEventListener('keydown', e => {
    if (typing(e) || e.repeat) return;
    if (e.code === 'Space' && P && !e.target.closest('button')) { e.preventDefault(); P.toggle(); }
    else if (PCK[e.code]) { audio.start(); noteOn(PCK[e.code], 85, e.timeStamp); }
  });
  addEventListener('keyup', e => { if (PCK[e.code]) noteOff(PCK[e.code]); });
  addEventListener('pointerdown', () => audio.start().catch(() => {}), { once: true });

  // ---------- Verbindung und Klang ----------
  const deviceKey = () => MI.names[0] || 'ohne';
  // Das Komplete Kontrol hat keinen eigenen Klang, das Roland schon
  const soundOn = () => S.set.soundBy[deviceKey()] ?? !MI.isRoland(deviceKey());
  const applySound = () => { audio.sound = soundOn(); audio.setVolume(S.set.volume); };
  MI.sysex = R.enabled = !!S.set.roland;
  const lagKey = () => R.on ? 'lagR' : 'lag'; // der Klick aus dem Klavier hat einen anderen Versatz als der aus der App
  const rolandState = () => !S.set.roland ? '' : MI.state !== 'on' ? 'Verbinde zuerst das Klavier.' : !MI.sysexOk ? 'Der Browser erlaubt die Steuerung des Klaviers nicht. Erlaube „MIDI-Geräte steuern“ über das Symbol links in der Adressleiste und lade die Seite neu.' : !MI.out ? 'Das Klavier nimmt gerade keine Befehle an. Schliesse die Roland-App und verbinde neu.' : R.reply ? `Verbunden. Das Klavier meldet Tempo ${R.reply}.` : 'Eingeschaltet. Öffne eine Übung, dann erscheint hier das Tempo, das dein Klavier meldet.';
  R.onreply = () => { const m = $('#s-rolm'); if (m) m.textContent = rolandState(); };
  MI.choice = S.set.input; MI.octave = S.set.octave;
  MI.onstate = () => {
    const b = $('#piano'), t = { on: MI.names.join(', '), none: 'Kein Klavier gefunden', busy: 'Klavier belegt', denied: 'MIDI nicht erlaubt', system: 'MIDI nicht verfügbar', unsupported: 'Browser ohne MIDI', idle: 'Klavier verbinden' }[MI.state];
    b.textContent = t; b.className = 'pill ' + (MI.state === 'on' ? 'on' : 'off'); b.title = t; applySound();
    if ($('#settings').open) settings();
    const h = $('#midihint'); if (h) h.innerHTML = hint();
  };
  const hint = () => ({
    idle: 'Klick oben auf „Klavier verbinden“ und erlaube den MIDI-Zugriff.',
    none: 'Der Browser sieht kein MIDI-Gerät. Prüfe das USB-Kabel und ob das Klavier eingeschaltet ist. Es wird dann von selbst erkannt.',
    busy: esc(MI.error), denied: 'Der MIDI-Zugriff ist blockiert. Erlaube ihn über das Symbol links in der Adressleiste und lade die Seite neu.',
    system: 'Der Browser kommt nicht an das MIDI-System des Computers. Starte den Browser neu und verbinde noch einmal.',
    unsupported: 'Dieser Browser kann kein MIDI. Öffne die Datei in Chrome oder Edge.', on: ''
  })[MI.state] + (MI.state === 'on' ? (audio.sound ? 'Der Klavierklang kommt aus der App.' : 'Der Klang kommt aus deinem Klavier.') : ' ' + (touch ? 'Zum Ausprobieren kannst du beim Üben unten auf die Tasten tippen.' : 'Zum Ausprobieren gehen beim Üben auch Maus und Computertasten A bis K.'));
  $('#piano').onclick = async () => { audio.start().catch(() => {}); if (MI.state === 'on') return settings(); await MI.connect(); if (MI.state !== 'on') settings(); };
  $('#gear').onclick = () => settings();

  const settings = () => {
    const d = $('#settings'), s = S.set;
    d.innerHTML = `<h2>Einstellungen</h2><p class="soft" style="margin-top:6px">${hint()}</p>${KL.profiles.other && `<div class="row" style="margin-top:14px">${KL.profiles.other}${KL.sync.button()}</div>`}<div class="form">
      <label>MIDI-Eingang<select id="s-in"><option value="auto">Automatisch</option>${(MI.all || []).map(n => `<option ${n === s.input ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <label class="check"><input type="checkbox" id="s-snd" ${soundOn() ? 'checked' : ''}> App spielt den Klavierklang für ${MI.names.length ? esc(MI.names[0]) : 'Maus und Tasten'}</label>
      <label>Lautstärke des Klavierklangs<input type="range" id="s-vol" min="0" max="1" step=".05" value="${s.volume}"></label>
      <label>Oktavlage des Keyboards<select id="s-oct">${[-2, -1, 0, 1, 2].map(o => `<option value="${o}" ${o === s.octave ? 'selected' : ''}>${o ? (o > 0 ? '+' : '−') + Math.abs(o) + (Math.abs(o) > 1 ? ' Oktaven' : ' Oktave') : 'Normal'}</option>`).join('')}</select><span class="soft">Ändere das, wenn deine tiefste Taste unten nicht ganz links aufleuchtet (49 Tasten).</span></label>
      ${s.roland || [...MI.all || [], MI.out?.name || ''].some(MI.isRoland) ? `<label class="check"><input type="checkbox" id="s-rol" ${s.roland ? 'checked' : ''}> Metronom des Roland nutzen: Die App stellt Tempo und Takt am Klavier ein und startet es beim Durchspielen</label><p class="soft" id="s-rolm" aria-live="polite">${rolandState()}</p>` : ''}
      <label><span>Zeitversatz ausgleichen${R.on ? ' (Metronom des Klaviers)' : ''}: <span id="s-lagv">${s[lagKey()] || 0}</span> ms</span><input type="range" id="s-lag" min="-100" max="300" step="10" value="${s[lagKey()] || 0}"><span class="soft">Stelle das höher, wenn die App dich beim Durchspielen als zu spät meldet, obwohl du genau im Klick spielst.</span></label>
      <label class="check"><input type="checkbox" id="s-fin" ${s.fingers ? 'checked' : ''}> Fingersätze in den Noten zeigen</label></div>
      <div class="row"><button id="s-re">Neu verbinden</button><button id="s-exp">Fortschritt sichern</button><label class="btn row" style="cursor:pointer">Sicherung laden<input type="file" id="s-imp" accept=".json" hidden></label><button class="main" id="s-ok">Fertig</button></div>
      <p class="soft" style="font-size:14px;margin-top:10px">Sichern und Laden gelten für ${KL.profiles.list().length > 1 ? `das Profil „${esc(KL.profiles.nameOf(KL.profiles.current() || who))}“` : 'dein Profil'}. Laden ersetzt dessen Fortschritt.${U ? ' Fotos sind in der Sicherung nicht enthalten.' : ''}</p><p id="s-msg" class="err"></p><p class="soft" id="s-version" style="font-size:14px;margin-top:12px">Version vom @STAND@</p><p class="soft" style="font-size:13px;margin-top:12px">Klavierklang: Salamander Grand Piano von Alexander Holm, CC BY 3.0. Notensatz: VexFlow. Schrift: Instrument Sans.${KL.photo.credit}</p>`;
    const on = (id, ev, f) => $(id).addEventListener(ev, f);
    on('#s-in', 'change', e => { s.input = MI.choice = e.target.value; save(); MI.rewire(); });
    on('#s-snd', 'change', e => { s.soundBy[deviceKey()] = e.target.checked; applySound(); save(); });
    on('#s-vol', 'input', e => { s.volume = +e.target.value; applySound(); save(); });
    on('#s-oct', 'change', e => { s.octave = MI.octave = +e.target.value; save(); });
    on('#s-lag', 'input', e => { $('#s-lagv').textContent = s[lagKey()] = +e.target.value; save(); });
    if ($('#s-rol')) on('#s-rol', 'change', async e => { P?.halt(); s.roland = MI.sysex = R.enabled = e.target.checked; save(); if (s.roland) await MI.reconnect(); else settings(); P?.redraw(true); });
    on('#s-fin', 'change', e => { s.fingers = e.target.checked; save(); P?.redraw(); });
    on('#s-re', 'click', () => MI.connect()); on('#s-ok', 'click', () => d.close());
    on('#s-exp', 'click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); const p = KL.profiles.current(); a.download = `pianapp-${p?.name ? p.name.replace(/[^\p{L}\p{N}]+/gu, '-') + '-' : ''}${day()}.json`; a.click(); });
    on('#s-imp', 'change', async e => { try { const x = JSON.parse(await e.target.files[0].text()); if (!x.prog || !x.set || !Array.isArray(x.own)) throw 0; Object.assign(S, x); save(); location.reload(); } catch { $('#s-msg').textContent = 'Diese Datei ist keine Sicherung von PianApp.'; } });
    if (!d.open) d.showModal();
  };

  // ---------- Lektion ----------
  const lesson = () => {
    const L = S.lesson;
    if (!L || L.day !== day() || L.minutes !== S.minutes) { S.lesson = { day: day(), minutes: S.minutes, i: 0, blocks: KL.makeLesson(S.minutes, items, own(), S.prog, Date.now()).map(b => ({ ...b, sec: 0 })) }; save(); }
    for (const b of S.lesson.blocks) if (!getItem(b.id)) b.id = 'ode-bass';
    return S.lesson;
  };
  const swap = i => {
    const b = lesson().blocks[i], used = [...(b.seen ||= []), b.id]; b.seen = used;
    const pool = items.filter(x => x.cat === b.cat).concat(b.cat === 'song' ? own() : []);
    if (used.length >= pool.length) b.seen = [];
    b.id = (b.cat === 'warmup' ? KL.pickWarmup(pool, S.prog, used) : KL.pickItem(pool, S.prog, Date.now(), used)).id; save(); home();
  };
  const home = () => {
    if (U) return pieces();
    const L = lesson(), done = L.i >= L.blocks.length, begun = L.i > 0 || L.blocks[0].sec > 0;
    main.innerHTML = `<div class="wrap today"><div class="top"><div><h1>${done ? 'Geschafft für heute' : 'Deine Lektion'}</h1><p class="soft" id="midihint" style="margin-top:8px;max-width:52ch">${hint()}</p></div>
      <div class="row"><span class="seg" role="group" aria-label="Dauer der Lektion">${Object.keys(PLAN).map(m => `<button data-min="${m}" class="${+m === S.minutes ? 'on' : ''}" aria-pressed="${+m === S.minutes}">${m} min</button>`).join('')}</span><button class="main ic i-play" id="go">${done ? 'Neue Lektion' : begun ? 'Weiter üben' : 'Lektion starten'}</button></div></div>
      <div class="time" aria-hidden="true">${L.blocks.map((b, i) => `<i class="${i < L.i ? 'done' : i === L.i ? 'now' : ''}" style="--m:${b.min}"></i>`).join('')}</div>
      <div class="blocks">${L.blocks.map((b, i) => { const it = getItem(b.id), past = i < L.i; return `<article class="block ${past ? 'done' : i === L.i ? 'now' : ''}">${past ? '<div class="min ic i-done" role="img" aria-label="Erledigt"></div>' : `<div class="min">${b.min}<small>min</small></div>`}<div><span class="soft">${CAT[b.cat]}</span><h2>${esc(it.title)}${it.sub ? `<span>, ${esc(it.sub)}</span>` : ''}</h2></div><div class="stage"><span class="soft">${stageName(b.id)}</span>${dots(b.id)}</div>${past ? '' : `${b.cat !== 'read' ? `<button class="sq ic i-swap" data-swap="${i}" title="Tauschen">${esc(it.title)} tauschen</button>` : ''}<button class="sq ic i-play" data-go="${i}" title="Hier starten">${esc(it.title)} starten</button>`}</article>`; }).join('')}</div></div>`;
    $$('[data-min]').forEach(b => b.onclick = () => { S.minutes = +b.dataset.min; save(); home(); });
    $('#go').onclick = () => { if (done) { S.lesson = null; save(); return home(); } startBlock(L.i); };
    $$('[data-go]').forEach(b => b.onclick = () => startBlock(+b.dataset.go));
    $$('[data-swap]').forEach(b => b.onclick = () => swap(+b.dataset.swap));
  };
  const startBlock = i => { const L = lesson(); L.i = i; save(); if (i >= L.blocks.length) { location.hash = 'heute'; return route(); } practice(getItem(L.blocks[i].id), { lesson: true }); };

  // ---------- Stücke ----------
  const listOf = xs => `<div class="list">${xs.map(i => `<div class="item"><div><strong>${esc(i.title)}</strong>${i.sub ? ` <span>${esc(i.sub)}</span>` : ''}<br><span class="soft">Stufe ${Math.min(5, i.level)}${i.by ? ', ' + esc(i.by) : ''}</span></div>${dots(i.id)}<div class="row"><button data-open="${esc(i.id)}">Üben</button>${i.def ? `<button data-edit="${esc(i.id)}">Bearbeiten</button><button data-del="${esc(i.id)}">Löschen</button>` : ''}</div></div>`).join('')}</div>`;
  const bindList = () => $$('[data-open]').forEach(b => b.onclick = () => practice(getItem(b.dataset.open), {}));
  const library = () => {
    main.innerHTML = `<div class="wrap" data-list><h1>Alle Stücke</h1><p class="soft" style="margin:8px 0 26px">Blaue Felder zeigen geschaffte Stufen: rechts, links, beide, dann 60, 80 und 100 % Tempo.</p><h2>Lernweg: Songs von einfach bis anspruchsvoll</h2>${listOf(KL.PATH.map(getItem))}${S.own.length ? `<h2>Eigene Songs</h2>${listOf(own()).replace(/<button data-(edit|del)[^>]*>[^<]*<\/button>/g, '')}` : ''}${['song', 'acc', 'coord', 'warmup'].map(c => `<h2>${{ song: 'Weitere Songs', acc: 'Begleitmuster', coord: 'Beidhändig spielen', warmup: 'Warmups' }[c]}</h2>${listOf(items.filter(i => i.cat === c && !i.path).sort((a, b) => c === 'song' ? 0 : a.level - b.level))}`).join('')}<h2>Blattspiel</h2>${listOf([getItem('blatt')])}</div>`;
    bindList();
  };

  // ---------- Eigene Begleitung ----------
  const editor = (o = { title: '', chords: '', ts: 4, tempo: 80, pattern: 'block' }) => {
    if (U) return manage();
    main.innerHTML = `<div class="wrap">${o.id ? '' : `<h1>Eigene Songs</h1><section id="drop"><h2>Noten importieren</h2><p class="soft">Es gehen Fotos, PDF, MusicXML (.musicxml, .xml, .mxl) und MIDI (.mid). ${KL.sync.on() ? 'Der Song kommt auf alle Geräte, die mit dem NAS verbunden sind.' : 'Der Song bleibt auf diesem Gerät.'} Wenn du die Wahl hast, nimm MusicXML. Fotografiere gerade von oben, bei gutem Licht und eine Seite pro Bild.</p>${PICK}<p class="soft" id="i-wait" role="status"></p><p class="err" id="i-err" role="alert"></p></section>`}
      ${S.own.length && !o.id ? `<h2>Gespeichert</h2>${listOf(own())}` : ''}
      <h2>Begleitung aus Akkorden</h2><p class="soft" style="margin-top:8px;max-width:68ch">Tippe die Akkorde deines Songs ein. Die App schreibt daraus Noten für beide Hände, mit kurzen Wegen zwischen den Griffen, und führt dich durch alle Übungsstufen.</p>
      <div class="form"><label class="full">Akkorde<textarea id="o-ch" rows="3" placeholder="C | G | Am | F">${esc(o.chords)}</textarea><span class="soft">Trenne Takte mit | und schreibe zwei Akkorde in einen Takt als „C G“. Ohne | gilt ein Akkord pro Takt. H und B bedeuten beide den Ton H, der Ton B heisst Bb.</span></label>
      <div class="full chips">${['C | G | Am | F', 'G | D | Em | C', 'Am | F | C | G', 'Dm7 | G7 | Cmaj7 | Am7'].map(c => `<button data-ex="${c}">${c}</button>`).join('')}</div>
      <label>Titel<input id="o-t" value="${esc(o.title)}" placeholder="Mein Song" maxlength="80"></label>
      <label>Muster<select id="o-p">${Object.entries(PATTERNS).map(([k, p]) => `<option value="${k}" ${k === o.pattern ? 'selected' : ''}>${p.name} (Stufe ${p.level})</option>`).join('')}</select></label>
      <label>Taktart<select id="o-ts"><option value="4">4/4</option><option value="3" ${o.ts === 3 ? 'selected' : ''}>3/4</option></select></label>
      <label>Zieltempo (Schläge pro Minute)<input id="o-bpm" type="number" min="40" max="180" value="${o.tempo}"></label></div>
      <p class="err" id="o-err"></p><button class="main" id="o-go">${o.id ? 'Änderungen speichern und üben' : 'Speichern und üben'}</button></div>`;
    if (!o.id) intake();
    $$('[data-ex]').forEach(b => b.onclick = () => { $('#o-ch').value = b.dataset.ex; });
    $('#o-go').onclick = () => {
      const c = KL.readChords($('#o-ch').value), err = !c.count ? 'Gib mindestens einen Akkord ein.' : c.bad.length ? `Diese Akkorde kenne ich nicht: ${c.bad.join(', ')}` : c.over.length ? `Höchstens vier Akkorde pro Takt: ${c.over[0]}` : +$('#o-ts').value === 3 && c.chords.split('|').some(b => b.trim().split(/\s+/).length > 2) ? 'Im 3/4-Takt gehen höchstens zwei Akkorde pro Takt.' : '';
      $('#o-err').textContent = err; if (err) return;
      const n = { id: o.id || 'own-' + Date.now(), title: $('#o-t').value.trim() || 'Begleitung ' + c.chords.split('|').slice(0, 4).map(x => x.trim()).join(' '), chords: c.chords, ts: +$('#o-ts').value, tempo: Math.min(180, Math.max(40, +$('#o-bpm').value || 80)), pattern: $('#o-p').value };
      if (o.id) { S.own = S.own.map(x => x.id === o.id ? n : x); if (o.chords !== n.chords || o.pattern !== n.pattern || o.ts !== n.ts) delete S.prog[o.id]; } else S.own.push(n);
      save(); practice(getItem(n.id), {});
    };
    bindList();
    $$('[data-edit]').forEach(b => b.onclick = async () => { const x = S.own.find(x => x.id === b.dataset.edit), shots = x.photos ? await KL.shots.get(shotKey(x.id)) : []; x.tracks ? importer(shots.length ? { ...x, shots } : x) : editor(x); main.scrollTop = 0; });
    $$('[data-del]').forEach(b => b.onclick = () => { if (b.dataset.sure) { S.own = S.own.filter(x => x.id !== b.dataset.del); delete S.prog[b.dataset.del]; save(); KL.shots.del(shotKey(b.dataset.del)); editor(); } else { b.dataset.sure = 1; b.textContent = 'Wirklich löschen?'; } });
  };

  // Dateien und Fotos annehmen: Dateiwahl, Kamera und Ablegen im Feld #drop
  const PICK = `<div class="row"><label class="btn main pick" id="u-cam">Noten fotografieren<input type="file" accept="image/*" capture="environment"></label><label class="btn pick" id="i-pick">Datei wählen<input type="file" id="i-file" multiple ${touch ? '' : 'accept="image/*,.mid,.midi,.kar,.rmi,.musicxml,.xml,.mxl,.pdf"'}></label></div>`;
  const intake = () => {
    let busy = 0;
    const open = async fs => {
      fs = [...fs]; if (!fs.length) return; const me = ++busy, live = () => me === busy && $('#i-file'), wait = t => { if (live()) $('#i-wait').textContent = t; }; $('#i-err').textContent = ''; wait('Datei wird gelesen …');
      try {
        const pics = fs.filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name)), f = fs.find(f => !pics.includes(f));
        if (pics.length && f) throw Object.assign(new Error('Wähle entweder Bilder oder eine Notendatei.'), { user: true });
        if (!pics.length && fs.length > 1) throw Object.assign(new Error('Wähle die Notendateien bitte einzeln.'), { user: true });
        if (pics.length) { const shots = []; for (const p of pics) shots.push(await KL.shots.add(p)); if (live()) photo({ shots, title: '' }); }
        else {
          let d; try { d = await KL.imports.read(new Uint8Array(await f.arrayBuffer()), f.name, (i, n) => wait(`Seite ${i} von ${n} wird gelesen …`)); } catch (e) {
            // Gescanntes PDF: Seiten als Bilder weiterreichen
            if (!e.scan) throw e; const { files, more } = await KL.pdfImages(new Uint8Array(await f.arrayBuffer()), (i, n) => wait(`Seite ${i} von ${n} wird vorbereitet …`)), shots = []; for (const p of files) shots.push(await KL.shots.add(p));
            if (live()) photo({ shots, title: f.name.replace(/\.[^.]+$/, '').replace(/_+/g, ' ').slice(0, 80), note: `Dieses PDF liest die App wie Fotos.${more ? ` Übernommen sind die ersten ${files.length} Seiten.` : ''}` }); return;
          }
          if (live()) importer(d);
        }
      } catch (e) { if (live()) $('#i-err').textContent = e.user ? e.message : 'Diese Datei liess sich nicht lesen.'; }
      wait('');
    };
    $$('#drop input').forEach(i => i.onchange = e => { open([...e.target.files]); e.target.value = ''; });
    const z = $('#drop'), over = on => z.classList.toggle('over', on); z.ondragover = e => { e.preventDefault(); over(true); }; z.ondragleave = () => over(false); z.ondrop = e => { e.preventDefault(); over(false); open(e.dataTransfer.files); };
  };

  // ---------- Import: Hände zuordnen und prüfen ----------
  // Kreisnoten: Das Foto mit den erkannten Tönen darüber. Antippen korrigiert, die Annahmen zum ganzen Blatt stehen darunter
  const circles = (box, d, changed) => {
    const k = d.kreise, DE = { c: 'C', d: 'D', e: 'E', f: 'F', g: 'G', a: 'A', b: 'H' }; let sel = null, adding = false;
    const label = n => { const { name } = KL.circles.pitch(k, n), l = name[0]; return name[1] === 'b' ? l === 'b' ? 'B' : DE[l] + '♭' : DE[l] + (name[1] === '#' ? '♯' : ''); };
    const pick = (id, xs, v) => `<select id="${id}">${xs.map(([a, t]) => `<option value="${a}" ${String(a) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    box.innerHTML = `<p class="soft">Aus dem Foto gelesen, jeder Kreis ist ein Viertel. Stimmt ein Ton nicht, tippe ihn auf dem Foto an.</p>${d.shots ? '<div class="kreise"></div><div class="row" id="k-act"></div>' : ''}
      <div class="form"><label>Schlüssel${pick('k-clef', [['g', 'Violinschlüssel (rechts von c’)'], ['f', 'Bassschlüssel']], k.clef)}</label>${k.mixed ? `<label>Kreise ohne Kreuz${pick('k-empty', [['hold', 'Ton davor weiter halten'], ['play', 'Neu anschlagen'], ['rest', 'Pause']], k.empty)}</label>` : ''}${k.tinted ? `<label>Farbige Kreise${pick('k-tint', [[-1, 'Schwarze Taste links (♭)'], [1, 'Schwarze Taste rechts (♯)'], [0, 'Weisse Taste']], k.tint)}</label>` : ''}</div>`;
    const go = () => { draw(); changed(); };
    const draw = () => {
      const fs = $$('.kreise figure', box); if (!fs.length) return; $$('.kreise button', box).forEach(b => b.remove());
      for (const r of k.rows) for (const n of r.notes) { const b = document.createElement('button'); b.style.left = n.x * 100 + '%'; b.style.top = n.y * 100 + '%'; b.textContent = label(n); b.className = [sel?.n === n && 'sel', !n.on && k.empty !== 'play' && 'leer'].filter(Boolean).join(' '); b.setAttribute('aria-label', 'Kreis ' + label(n)); b.onclick = e => { e.stopPropagation(); adding = false; sel = sel?.n === n ? null : { n, r }; draw(); }; fs[r.page]?.append(b); }
      const act = $('#k-act'), B = (t, f, on) => { const b = document.createElement('button'); b.textContent = t; if (on !== undefined) b.setAttribute('aria-pressed', on); b.onclick = f; return b; };
      if (sel) {
        const { n, r } = sel, move = v => () => { n.s += v; n.y = KL.circles.yOf(r, n.x, n.s); delete n.a; go(); }, alt = v => () => { n.a = (n.a ?? (n.c ? k.tint : 0)) === v ? 0 : v; go(); }, now = n.a ?? (n.c ? k.tint : 0);
        act.replaceChildren(B('Höher', move(1)), B('Tiefer', move(-1)), B('♭', alt(-1), now === -1), B('♯', alt(1), now === 1), ...(k.mixed ? [B('Mit Kreuz', () => { n.on = !n.on; go(); }, n.on)] : []), B('Entfernen', () => { r.notes = r.notes.filter(x => x !== n); sel = null; go(); }));
      } else act.replaceChildren(B(adding ? 'Tippe auf die Stelle im Foto' : 'Kreis hinzufügen', () => { adding = !adding; draw(); }, adding));
    };
    if (d.shots) {
      const wrap = $('.kreise', box), tmp = document.createElement('div'); pictures(tmp, d.shots);
      wrap.replaceChildren(...[...tmp.children].map((m, page) => { const f = document.createElement('figure'); f.append(m); f.onclick = e => {
        if (!adding) { if (sel) { sel = null; draw(); } return; }
        const q = m.getBoundingClientRect(), x = (e.clientX - q.left) / q.width, y = (e.clientY - q.top) / q.height; let best = null;
        for (const r of k.rows) if (r.page === page) { const s = KL.circles.stepAt(r, x, y), far = Math.max(0, -s, s - 8); if (!best || far < best.far) best = { r, s, far }; }
        if (!best || best.far > 4) return; const { r, s } = best, n = { x, y: KL.circles.yOf(r, x, s), s, on: true }; r.notes.push(n); adding = false; sel = { n, r }; go();
      }; return f; }));
      draw();
    }
    $('#k-clef').onchange = e => { k.clef = e.target.value; go(); };
    if ($('#k-empty')) $('#k-empty').onchange = e => { k.empty = e.target.value; go(); };
    if ($('#k-tint')) $('#k-tint').onchange = e => { k.tint = +e.target.value; go(); };
  };
  const importer = (src, undo = []) => {
    const fix = !src.kreise, G = src.guide?.on && src.plan && src.shots ? { ...src.guide, ok: [...src.guide.ok] } : null, d = { ...src, ...(G && { fold: false, guide: G }), roles: [...src.roles], ...(src.kreise && { kreise: structuredClone(src.kreise) }) }, n = KL.imports.barCount(d), num = v => Math.round(+v);
    d.fold ??= !/roland|fp-?\d/i.test(deviceKey());
    const sigs = [...new Set(d.bars.map(b => b[1]))];
    const roles = [['r', 'Rechte Hand'], ['l', 'Linke Hand'], ['s', 'Auf beide Hände aufteilen'], ['b', 'App spielt mit'], ['', 'Weglassen']];
    const bars = v => Array.from({ length: n }, (_, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${i + 1}</option>`).join('');
    main.innerHTML = `<div class="wrap${G ? ' gefuehrt' : ''}">${G ? '<div class="g" id="g-top"><div class="row"><h2 id="g-t"></h2><button id="g-pause">Später weiter</button><button id="g-alle">Alle Takte</button></div><div id="g-bild"></div><p class="soft" id="g-info"></p></div>' : ''}<h1>${src.id ? 'Song bearbeiten' : 'Song einrichten'}</h1>
      <div class="form"><label>Titel<input id="i-t" value="${esc(d.title)}" maxlength="80"></label><label>Zieltempo (Viertel pro Minute)<input id="i-bpm" type="number" min="30" max="240" value="${d.tempo}"></label>${fix ? `<label>Taktart<select id="i-meter">${sigs.length > 1 || !KL.edit.METERS.includes(sigs[0]) ? `<option value="" selected disabled>${sigs.length > 1 ? 'Gemischt' : esc(sigs[0])}</option>` : ''}${KL.edit.METERS.map(m => `<option ${sigs.length === 1 && m === sigs[0] ? 'selected' : ''}>${m}</option>`).join('')}</select></label>` : ''}
      <label>Von Takt<select id="i-from">${bars(d.from)}</select></label><label>Bis Takt<select id="i-to">${bars(d.to)}</select></label></div>
      <h2>Wer spielt was?</h2><div class="list">${d.tracks.map((t, i) => `<label class="item track"><span><strong>${esc(t.name)}</strong> <span class="soft" data-count>${t.n.length} ${t.n.length === 1 ? 'Ton' : 'Töne'}</span></span><select data-role="${i}">${roles.map(([k, x]) => `<option value="${k}" ${k === d.roles[i] ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`).join('')}</div>
      <label class="check" id="i-foldrow"><input type="checkbox" id="i-fold" ${d.fold ? 'checked' : ''}><span id="i-foldt"></span></label>
      <p class="err" id="i-err" role="alert"></p><div class="row"><button class="main" id="i-go">${U ? 'Speichern' : 'Speichern und üben'}</button><button id="i-no">Abbrechen</button><button id="i-mid">Als MIDI-Datei speichern</button></div>
      <h2 style="margin-top:30px">Vorschau</h2>${d.pdf ? `<p class="soft" id="i-pdf">Aus dem PDF gelesen. Vergleiche die Vorschau mit deinen Noten.${d.doubt?.length ? ` <strong>Unsicher ${d.doubt.length === 1 ? 'ist Takt' : 'sind die Takte'} ${d.doubt.slice(0, 20).join(', ')}${d.doubt.length > 20 ? ' und weitere' : ''}</strong>${n > d.doubt.length ? ', dort ging der Rhythmus nicht auf' : ''}.` : ''}</p>` : ''}${d.kreise ? '<div id="i-kreise"></div>' : d.shots ? `<p class="soft" id="i-shot">Aus dem Foto gelesen. Vergleiche die Vorschau mit deinen Noten, beim Lesen können Fehler passieren.${d.doubt?.length ? ` <strong>Unsicher ${d.doubt.length === 1 ? 'ist Takt' : 'sind die Takte'} ${d.doubt.slice(0, 20).map(Number).join(', ')}${d.doubt.length > 20 ? ' und weitere' : ''}</strong>, dort geht der Rhythmus nicht auf.` : ''}</p><div class="shots" id="i-shots"></div>${d.plan ? '<p><button id="g-start">Takt für Takt durchgehen</button></p>' : ''}` : ''}<p class="soft" id="i-info"></p>${fix ? '<p class="soft">Stimmt etwas nicht? Tippe einen Ton an, um ihn zu ändern, oder zieh ihn danach höher oder tiefer. Auch Pausen kannst du antippen und löschen. Fehlt ein Ton, wähle „Ton einfügen“.</p>' : ''}<div id="i-score" class="g"></div>${fix ? '<div id="i-fix" class="g"></div>' : ''}</div>`;
    let piece = null, view = null, sel = null, adding = false, note = '', flat = null, dragged = false, spot = null, saved = null, pause = null; const E = KL.edit, snap = () => ({ tracks: d.tracks, bars: d.bars, chords: d.chords, from: d.from, to: d.to, doubt: d.doubt, at: G?.i });
    // Andere Takteinteilung: Maske neu aufbauen, Titel, Tempo und Rückgängig behalten
    const again = x => { Object.assign(d, x); if (d.plan && d.plan.reduce((a, r) => a + r.bars.length - 1, 0) !== KL.imports.barCount(d)) { delete d.plan; delete d.guide; } d.title = $('#i-t').value; d.tempo = num($('#i-bpm').value) || d.tempo; const y = main.scrollTop; importer({ ...d }, undo); main.scrollTop = y; };
    // Einzelne Töne berichtigen: Kopf im Notenbild → Ton in der Spur, aus der er stammt
    const origin = () => { let from = 0, left = d.from; for (const [len, , c = 1] of d.bars) { const n = Math.min(left, c); from += n * len; left -= n; } return from; };
    const source = h => {
      if (flat?.piece !== piece) flat = { piece, notes: flatten(piece), starts: KL.starts(piece) };
      const m = KL.midi(piece.bars[h.bar][h.vo][h.idx].n[h.k]), t = flat.starts[h.bar] + piece.bars[h.bar][h.vo].slice(0, h.idx).reduce((a, e) => a + e.d, 0), f = flat.notes.find(n => n.midi === m && n.hand === h.vo[0] && n.t <= t + .01 && n.t + n.d > t + .01); if (!f) return null;
      const from = origin(); let best = null; d.tracks.forEach((tr, ti) => { if ('rls'.includes(d.roles[ti] || '-') && (d.roles[ti] === 's' || d.roles[ti] === f.hand)) tr.n.forEach((n, ni) => { const e = Math.abs(n[1] - from - f.t * 480); if ((d.fold ? (n[0] - m) % 12 === 0 : n[0] === m) && e < 60 && (!best || e < best.e)) best = { ti, ni, e }; }); }); return best;
    };
    // f ändert eine Kopie der Spur und gibt den Ton zurück, der markiert bleibt; null heisst: kein Platz
    const change = (ti, f, no = 'Dafür ist in diesem Takt kein Platz. Kürze oder lösche zuerst einen anderen Ton.') => {
      const next = structuredClone(d.tracks), l = next[ti].n, n = f(l); if (n === null) { note = no; return bar(); }
      undo.push(snap()); d.tracks = next; note = ''; sel = n ? { at: { ti, ni: l.indexOf(n) } } : null; if (n) spot = n[1]; show(true);
    };
    // Pause entfernen: Die folgenden Töne derselben Stimme rücken im Takt nach vorn. Mit fill, oder wenn keiner folgt, klingt stattdessen der Ton davor weiter.
    const close = fill => {
      const { vo, bar: b, t, d: len } = pause, mates = view.heads.filter(h => h.bar === b && h.vo === vo), after = fill ? [] : mates.filter(h => h.t > t), early = mates.filter(h => h.t < t), top = Math.max(...early.map(h => h.t)), hit = after.length ? after : early.filter(h => h.t === top);
      if (!hit.length) { note = fill ? 'Vor dieser Pause steht im Takt kein Ton.' : 'In diesem Takt spielt die Hand nichts, darum bleibt die Pause stehen.'; return bar(); }
      const next = structuredClone(d.tracks), seen = new Set(), at0 = origin(); for (const h of hit) { const at = source(h); if (at) seen.add(next[at.ti].n[at.ni]); }
      for (const n of seen) { if (after.length) n[1] -= len * 480; else n[2] = at0 + (t + len) * 480 - n[1]; }
      for (const x of next) x.n.sort((a, b) => a[1] - b[1]); undo.push(snap()); d.tracks = next; spot = at0 + t * 480; pause = null; note = ''; show(true);
    };
    const edit = (f, no) => change(sel.at.ti, l => f(l, l[sel.at.ni]), no), high = (n, m) => edit((l, x) => E.pitch(l, x, m), 'Weiter reicht die Tastatur nicht.');
    const label = m => `${E.name(m, d.key)}, Oktave ${Math.floor(m / 12) - 1}`;
    // Geführt: Ton für Ton von links nach rechts, bei gleichem Einsatz zuerst die rechte Hand von oben
    let step = 0, drawn = -1; const walk = () => { if (!view) return []; const seen = new Set(); return view.heads.filter(h => h.bar === G.i).sort((a, b) => a.t - b.t || a.y - b.y).filter(h => { const at = source(h), k = at && at.ti + '.' + at.ni; return at && !seen.has(k) && seen.add(k); }); }; // übergebundene Köpfe zählen als ein Ton
    const where = l => l.findIndex(h => { const a = source(h); return a?.ti === sel.at.ti && a.ni === sel.at.ni; });
    const pick = h => { const at = h && source(h); sel = at ? { h, at } : null; if (at) spot = d.tracks[at.ti].n[at.ni][1]; };
    const turn = i => { if (i >= n) return leave(`Alle ${n} Takte sind durchgesehen. Schau dir das Ganze noch einmal an und speichere es.`); G.i = Math.max(0, i); step = 0; sel = pause = null; adding = false; note = ''; main.scrollTop = 0; show(); main.scrollTop = 0; };
    const leave = say => { const { fold, ...x } = d; importer({ ...x, guide: { ...G, on: false }, title: $('#i-t').value }, undo); main.scrollTop = 0; if (say) $('.wrap h1').after(Object.assign(document.createElement('p'), { id: 'g-fertig', textContent: say })); };
    const agree = all => { const l = walk(), at = sel ? where(l) : step; if (!all && at + 1 < l.length) { step = at + 1; note = ''; pause = null; pick(l[step]); return bar(); } G.ok[G.i] = true; turn(G.i + 1); };
    const top = () => {
      if (drawn !== G.i) { drawn = G.i; snippet($('#g-bild'), d, G.i); }
      const l = walk(), at = sel ? where(l) : -1, doubt = d.doubt?.includes(G.i + 1), N = d.bars[0][0] / 480, gaps = ['r', 'l'].flatMap(h => { const s = (view?.rests || []).filter(x => x.bar === G.i && x.vo === h).reduce((a, x) => a + x.d, 0), some = l.some(x => x.vo[0] === h); return some && s ? [`${h === 'r' ? 'Rechte' : 'Linke'} Hand: ${String(+(N - s).toFixed(2)).replace('.', ',')} von ${String(N).replace('.', ',')} Vierteln, der Rest ist Pause.`] : []; });
      if (at >= 0) step = at; $('#g-t').textContent = `Takt ${G.i + 1} von ${n}${G.ok[G.i] ? ', bestätigt' : ''}`;
      $('#g-info').textContent = [l.length ? at >= 0 ? `Ton ${at + 1} von ${l.length}.` : '' : 'Hier habe ich keinen Ton gelesen. Füge die Töne ein oder bestätige den leeren Takt.', ...gaps, doubt ? 'Unsicher gelesen, schau genau hin.' : ''].filter(Boolean).join(' ');
    };
    const bar = () => {
      const box = $('#i-fix'); if (!box) return; const n = sel && d.tracks[sel.at.ti].n[sel.at.ni], B = (t, go, tip) => { const b = document.createElement('button'); b.textContent = t; if (tip) { b.title = tip; b.setAttribute('aria-label', tip); } b.onclick = go; return b; }, row = (...x) => { const r = document.createElement('div'); r.className = 'row'; r.append(...x); return r; }, out = [];
      view?.ring(sel?.h ?? pause, n ? { drag: k => { dragged = true; const s = $('#i-tone'); if (s) s.textContent = label(E.step(n[0], k, d.key)); }, drop: k => { setTimeout(() => { dragged = false; }); if (k) high(n, E.step(n[0], k, d.key)); } } : {});
      $$('[data-count]').forEach((x, i) => { const c = d.tracks[i].n.length; x.textContent = `${c} ${c === 1 ? 'Ton' : 'Töne'}`; });
      if (n) {
        const tone = document.createElement('strong'), v = document.createElement('select'), now = E.VALUES.find(([b]) => Math.abs(b * 480 - n[2]) < 15); tone.id = 'i-tone'; tone.textContent = label(n[0]); v.id = 'i-value'; v.setAttribute('aria-label', 'Notenwert');
        v.innerHTML = (now ? '' : '<option value="" selected disabled>Anderer Wert</option>') + E.VALUES.map(([b, t]) => `<option value="${b}" ${now?.[0] === b ? 'selected' : ''}>${t}</option>`).join(''); v.onchange = () => edit((l, x) => E.value(d, l, x, +v.value));
        out.push(row(tone, v), row(B('Höher', () => high(n, E.step(n[0], 1, d.key))), B('Tiefer', () => high(n, E.step(n[0], -1, d.key))), B('♯', () => high(n, n[0] + 1), 'Halbton höher'), B('♭', () => high(n, n[0] - 1), 'Halbton tiefer'), B('Früher', () => edit((l, x) => E.move(d, l, x, -.5), 'Davor ist kein Platz. Kürze oder lösche zuerst den Ton davor.')), B('Später', () => edit((l, x) => E.move(d, l, x, .5))), B('Löschen', () => change(sel.at.ti, l => { l.splice(sel.at.ni, 1); }))));
      }
      if (pause) { const s = document.createElement('strong'), v = E.VALUES.find(([b]) => Math.abs(b - pause.d) < .03); s.id = 'i-tone'; s.textContent = 'Pause' + (v ? ', ' + v[1] : ''); out.push(row(s), row(B('Pause löschen', () => close(false)), B('Ton davor verlängern', () => close(true)))); }
      const add = B(adding ? 'Einfügen abbrechen' : 'Ton einfügen', () => { adding = !adding; sel = pause = null; note = adding ? 'Tippe im Notenbild auf die Stelle, wo der Ton hingehört.' : ''; bar(); }); add.id = 'i-add';
      if (note) { const p = document.createElement('p'); p.id = 'i-note'; p.setAttribute('role', 'status'); p.textContent = note; out.push(p); }
      const last = [...(piece ? [add] : []), ...(undo.length || n || pause ? [B('Rückgängig', () => { const x = undo.pop(), same = x.bars === d.bars; if (G && x.at !== undefined && x.at !== G.i) { Object.assign(d, { tracks: x.tracks }); return turn(x.at); } if (!same) return again(x); Object.assign(d, { tracks: x.tracks }); sel = pause = null; note = ''; show(true); }), G ? '' : B(saved === d.tracks ? 'Gespeichert' : 'Speichern', async () => { if (!piece) return; const now = d.tracks; note = ''; if (await store()) saved = now; if (preview === show) bar(); })] : [])].filter(Boolean); last.slice(piece ? 1 : 0).forEach(b => { b.disabled = !undo.length || b.textContent === 'Gespeichert'; }); if (n || pause) out[1].append(...last); // gesperrt statt versteckt, damit die Leiste gleich hoch bleibt
      else out.push(row(...last));
      if (G) { top(); const ja = B('Ton stimmt', () => agree(false)), alle = B('Ganzer Takt stimmt', () => agree(true)), vor = B('Zurück', () => turn(G.i - 1)); ja.className = 'main'; ja.disabled = !n; vor.disabled = !G.i; out.push(Object.assign(row(ja, alle, vor), { id: 'g-ja' })); }
      box.replaceChildren(...out);
      // Der markierte Ton soll nicht unter der Leiste oder der Kopfzeile liegen
      const r = $('#i-score .ring')?.getBoundingClientRect(), b = box.getBoundingClientRect(), t = main.getBoundingClientRect().top; if (r && r.bottom > b.top - 16) main.scrollTop += r.bottom - b.top + 16; else if (r && r.top < t + 30) main.scrollTop -= t + 30 - r.top;
    };
    const put = (x, y) => {
      const p = view.at(x, y); if (!p) return; const want = d.tracks.map((t, i) => i).filter(i => d.roles[i] === p.hand || d.roles[i] === 's').sort((a, b) => (d.roles[b] === p.hand) - (d.roles[a] === p.hand) || d.tracks[b].n.length - d.tracks[a].n.length)[0];
      if (want === undefined) { note = `Für die ${p.hand === 'r' ? 'rechte' : 'linke'} Hand gibt es in diesem Stück keine Stimme. Tippe ins andere System.`; return bar(); }
      adding = false; change(want, l => E.insert(d, l, E.natural(p.step, d.key), E.snap(d, l, origin() + p.t * 480)), 'Hier lässt sich kein Ton einfügen.');
    };
    const tap = box => {
      box.onclick = e => { if (dragged) { dragged = false; return; } const q = $('svg', box)?.getBoundingClientRect(); if (!q || !piece) return; const x = e.clientX - q.left, y = e.clientY - q.top; if (adding) return put(x, y); const h = view.head(x, y), at = h && !h.rest && source(h); note = ''; pause = h?.rest ? h : null; sel = at ? { h, at } : null; if (at) spot = d.tracks[at.ti].n[at.ni][1]; bar(); };
      // Nach einer Änderung bleibt der Ton markiert
      if (sel) { const { ti, ni } = sel.at, pc = d.tracks[ti].n[ni][0] % 12, h = view.heads.find(h => { if (KL.midi(piece.bars[h.bar][h.vo][h.idx].n[h.k]) % 12 !== pc) return false; const s = source(h); return s?.ti === ti && s.ni === ni; }); sel = h ? { h, at: sel.at } : null; }
      if (G && !sel && !adding) { const l = walk(); pick(l[Math.min(step, l.length - 1)]); }
      dragged = false; bar();
    };
    const show = async stay => {
      const line = () => stay === true && view && spot !== null ? view.pos((spot - origin()) / 480).y : 0, was = line(), out = KL.imports.outside(d); $('#i-foldrow').hidden = !out; $('#i-foldt').textContent = `${out} ${out === 1 ? 'Ton liegt' : 'Töne liegen'} ausserhalb von 49 Tasten. Um Oktaven in den Bereich verschieben.`;
      const none = !G && !d.roles.some((r, i) => 'rls'.includes(r || '-') && d.tracks[i].n.length); piece = none ? null : KL.imported({ ...d });
      if (piece && !G && !flatten(piece).length) piece = null;
      $('#i-err').textContent = piece ? '' : none ? 'Gib mindestens einer Hand eine Stimme.' : 'In diesen Takten haben deine Hände nichts zu spielen.'; $('#i-go').disabled = !piece; if (!piece) $('#i-info').textContent = '';
      await KL.score.ready; const box = $('#i-score'); if (!box || preview !== show) return;
      // Beim Neuzeichnen ist das Notenbild kurz leer; ohne feste Höhe spränge die Seite nach oben
      pause = null; const at = main.scrollTop; box.style.minHeight = box.offsetHeight + 'px'; box.replaceChildren(); view = null; if (!piece) { box.style.minHeight = ''; sel = null; if (fix) bar(); return; }
      const k = Math.min(fix ? 80 : 8, piece.bars.length); $('#i-info').textContent = `${k < piece.bars.length ? `Die ersten ${k} von ${piece.bars.length} Takten` : 'Alle Takte'}, Stufe ${piece.level}.${d.midi ? ' MIDI enthält keine Noten, nur Tasten und Zeiten. Hände und Notenwerte sind deshalb geschätzt.' : ''}`;
      view = KL.score.render(box, piece, { from: G ? G.i : 0, to: G ? G.i : k - 1, beats: !!G, fingers: S.set.fingers }); box.style.minHeight = ''; main.scrollTop = at + line() - was; if (fix) tap(box); // bricht das Notenbild anders um, wandert die Seite mit dem Takt mit
    };
    if (G) {
      $('#g-alle').onclick = () => leave();
      $('#g-pause').onclick = async () => { if (!d.tracks.some(t => t.n.length)) { note = 'Zum Speichern braucht es mindestens einen Ton.'; return bar(); } const x = await store(); if (!x) return bar(); setPreview(null); U ? manage(`„${x.title}“ ist gespeichert. Mit „Bearbeiten“ machst du bei Takt ${G.i + 1} weiter.`) : (editor(), $('#i-wait').textContent = `„${x.title}“ ist gespeichert. Mit „Bearbeiten“ machst du bei Takt ${G.i + 1} weiter.`); };
    }
    if ($('#g-start')) $('#g-start').onclick = () => { const { ok = [], i = 0 } = d.guide || {}, open = Array.from({ length: n }, (_, i) => i).find(i => !ok[i]); importer({ ...d, title: $('#i-t').value, from: 0, to: n - 1, guide: { on: true, i: open ?? 0, ok: open === undefined ? [] : ok } }, undo); };
    setPreview(show); show();
    if (d.kreise) circles($('#i-kreise'), d, () => {
      const r = KL.circles.piece(d.kreise), was = n; if (!r) { $('#i-err').textContent = 'Ohne Kreise gibt es nichts zu spielen.'; $('#i-go').disabled = true; $('#i-score').replaceChildren(); return; }
      Object.assign(d, { bars: r.bars, tracks: r.tracks, key: r.key }); $('[data-count]').textContent = `${r.tracks[0].n.length} ${r.tracks[0].n.length === 1 ? 'Ton' : 'Töne'}`;
      if (KL.imports.barCount(d) !== was) { d.title = $('#i-t').value; d.tempo = num($('#i-bpm').value) || d.tempo; d.from = r.from; d.to = r.to; const y = main.scrollTop; importer({ ...d }); main.scrollTop = y; } else show();
    }); else if (d.shots) pictures($('#i-shots'), d.shots);
    if (fix) $('#i-meter').onchange = e => { undo.push(snap()); again({ ...E.meter(d, e.target.value), doubt: [] }); };
    $('#i-from').onchange = e => { d.from = +e.target.value; if (d.to < d.from) $('#i-to').value = d.to = d.from; show(); };
    $('#i-to').onchange = e => { d.to = +e.target.value; if (d.from > d.to) $('#i-from').value = d.from = d.to; show(); };
    $$('[data-role]').forEach(s => s.onchange = () => { d.roles[+s.dataset.role] = s.value; show(); });
    $('#i-fold').onchange = e => { d.fold = e.target.checked; show(); };
    $('#i-mid').onclick = () => {
      const title = $('#i-t').value.trim() || 'Mein Song', u = URL.createObjectURL(new Blob([KL.imports.toMidi({ ...d, title, tempo: Math.min(240, Math.max(30, num($('#i-bpm').value) || 80)) })], { type: 'audio/midi' })), a = document.createElement('a');
      a.href = u; a.download = title.replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.mid'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1e4);
    };
    $('#i-no').onclick = () => { setPreview(null); editor(); main.scrollTop = 0; };
    const store = async () => {
      const { shots, newId, ...keep } = d, before = S.own, prog = src.id && S.prog[src.id], old = before.find(o => o.id === src.id);
      const x = { ...keep, id: src.id || newId || 'own-' + Date.now(), title: $('#i-t').value.trim() || 'Mein Song', tempo: Math.min(240, Math.max(30, num($('#i-bpm').value) || 80)) };
      S.own = src.id ? before.map(o => o.id === x.id ? x : o) : [...before, x];
      if (old && ['roles', 'from', 'to', 'fold', 'bars'].some(k => String(old[k]) !== String(x[k]))) delete S.prog[x.id];
      if (!save()) { S.own = before; if (prog) S.prog[src.id] = prog; save(); $('#i-err').textContent = note = 'Der Speicher dieses Browsers ist voll oder gesperrt. Lösche einen anderen importierten Song und versuche es noch einmal.'; return null; }
      src = { ...x, roles: [...x.roles] }; if (shots) await KL.shots.put(shotKey(x.id), shots); return x;
    };
    $('#i-go').onclick = async () => {
      if (!piece) return; const x = await store(); if (!x) return;
      if (U) { setPreview(null); return manage(`„${x.title}“ ist gespeichert.`); }
      practice(getItem(x.id), {});
    };
    main.scrollTop = 0;
  };

  // ---------- Fortschritt ----------
  const progress = () => {
    if (U) return minutes();
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; });
    const mon = new Date(); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    const wk = Object.entries(S.log).filter(([d]) => d >= day(mon)), min = Math.round(wk.reduce((a, x) => a + x[1], 0) / 60), top = Math.max(30 * 60, ...days.map(d => S.log[day(d)] || 0));
    const list = [...items, ...own()].filter(i => S.prog[i.id]?.last).sort((a, b) => S.prog[b.id].last - S.prog[a.id].last);
    main.innerHTML = `<div class="wrap"><h1>Fortschritt</h1><div class="stats"><div><b>${min} min</b>diese Woche, Ziel 90</div><div><b>${wk.filter(x => x[1] >= 300).length} von 3</b>Übungstage diese Woche</div><div><b>${list.filter(i => stageOf(i.id) >= 6).length}</b>Stücke ganz geschafft</div></div>
      <h2>Minuten pro Tag, letzte zwei Wochen</h2><div class="week">${days.map(d => { const s = S.log[day(d)] || 0; return `<div>${s >= 30 ? Math.max(1, Math.round(s / 60)) : ''}<i class="${s ? '' : 'nil'}" style="height:${s / top * 100}px"></i>${d.getDate()}.</div>`; }).join('')}</div>
      <h2>Zuletzt geübt</h2>${list.length ? listOf(list).replace(/<button data-(edit|del)[^>]*>[^<]*<\/button>/g, '') : '<p class="soft" style="margin-top:8px">Noch nichts. Starte unter „Heute“ deine erste Lektion.</p>'}</div>`;
    bindList();
  };

  // ---------- Unterricht: nur die Stücke, die gerade in der Klavierstunde dran sind ----------
  const entry = id => S.prog[id] ??= { stage: 0, runs: [] };
  const shotKey = id => who.id + '/' + id;
  // Zuletzt gewählte Einstellung des Stücks; beim ersten Mal beide Hände, die App wartet
  const free = (piece, n) => { const f = S.prog[piece.id]?.cfg, ok = f && f.from >= 0 && f.from <= f.to && f.to < n; return { stage: null, hands: piece.only || 'rl', mode: 'wait', speed: 1, ...(f && { hands: f.hands, mode: f.mode, speed: f.speed }), from: ok ? f.from : 0, to: ok ? f.to : n - 1 }; };
  let secs = 0; const practised = id => { if (secs.id !== id) secs = { id, n: 0 }; if (++secs.n >= 60) entry(id).last = Date.now(); };
  const when = id => { const t = S.prog[id]?.last; if (!t) return 'Noch nicht geübt'; const a = new Date(t), b = new Date(); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); const n = Math.round((b - a) / 864e5); return n < 1 ? 'Heute geübt' : n === 1 ? 'Gestern geübt' : `Vor ${n} Tagen geübt`; };
  const pictures = (box, pages) => { box.replaceChildren(...pages.map((b, i) => { const m = new Image(); m.alt = `Seite ${i + 1}`; m.src = URL.createObjectURL(b); m.onload = m.onerror = () => URL.revokeObjectURL(m.src); return m; })); if (!pages.length) box.textContent = 'Das Foto ist auf diesem Gerät nicht mehr vorhanden.'; };
  const rows = (xs, f) => `<div class="blocks">${xs.map(i => `<article class="block piece"><div><h2>${esc(i.title)}</h2><span class="soft">${i.sheet ? 'Nur Foto, ohne Prüfung. ' : ''}${when(i.id)}</span></div>${f(i)}</article>`).join('')}</div>`;
  const pieces = () => {
    const xs = own(), ps = KL.profiles.list();
    main.innerHTML = `<div class="wrap today">${ps.length > 1 ? `<div class="players" role="group" aria-label="Wer spielt?">${ps.map(p => `<button data-who="${esc(p.id)}" aria-pressed="${p.id === who.id}"><i aria-hidden="true">${esc([...KL.profiles.nameOf(p)][0].toUpperCase())}</i>${esc(KL.profiles.nameOf(p))}</button>`).join('')}</div>` : ''}<div class="top"><div><h1>Deine Stücke</h1><p class="soft" id="midihint" style="margin:8px 0 26px;max-width:52ch">${hint()}</p></div></div>${xs.length ? rows(xs, i => `<button class="main ic i-play" data-open="${esc(i.id)}" aria-label="${esc(i.title)} üben">Üben</button>`) : '<section class="empty"><h2>Noch keine Stücke</h2><p class="soft">Fotografiere die Noten aus der Klavierstunde oder lade eine Datei. Hier stehen dann nur diese Stücke.</p><button class="main" id="u-add">Stück hinzufügen</button></section>'}</div>`;
    $$('[data-who]').forEach(b => b.onclick = () => { if (b.dataset.who !== who.id) { save(); KL.profiles.use(b.dataset.who); } });
    bindList(); if ($('#u-add')) $('#u-add').onclick = () => { location.hash = 'eigene'; };
  };
  const manage = (note = '') => {
    const xs = own();
    main.innerHTML = `<div class="wrap"><h1>Stücke verwalten</h1><section id="drop"><h2>Stück hinzufügen</h2><p class="soft">Fotografiere die Noten gerade von oben, bei gutem Licht und eine Seite pro Bild. Es gehen auch Dateien: Bilder, PDF, MusicXML oder MIDI. ${KL.sync.on() ? 'Die Stücke kommen auf alle Geräte, die mit dem NAS verbunden sind.' : 'Alles bleibt auf diesem Gerät.'}</p>${PICK}<p class="soft" id="i-wait" role="status">${esc(note)}</p><p class="err" id="i-err" role="alert"></p></section>
      <h2>Aktuelle Stücke</h2>${xs.length ? `<p class="soft" style="margin:6px 0 14px">Lösche ein Stück, sobald es in der Klavierstunde nicht mehr dran ist.</p>${rows(xs, i => `<div class="row"><button data-edit="${esc(i.id)}">Bearbeiten</button><button data-del="${esc(i.id)}">Löschen</button></div>`)}${xs.length > 1 ? '<p style="margin-top:18px"><button id="u-all">Alle Stücke löschen</button></p>' : ''}` : '<p class="soft" style="margin-top:8px">Noch keine.</p>'}</div>`;
    main.scrollTop = 0; intake();
    const remove = async ids => { S.own = S.own.filter(x => !ids.includes(x.id)); for (const id of ids) { delete S.prog[id]; await KL.shots.del(shotKey(id)); } save(); manage(); };
    const twice = (b, t, f) => { b.onclick = () => { if (b.dataset.sure) return f(); b.dataset.sure = 1; b.textContent = t; }; };
    $$('[data-edit]').forEach(b => b.onclick = async () => { const x = S.own.find(x => x.id === b.dataset.edit); if (!x.photos) return importer(x); const shots = await KL.shots.get(shotKey(x.id)); x.tracks ? importer(shots.length ? { ...x, shots } : x) : photo({ id: x.id, title: x.title, shots }); });
    $$('[data-del]').forEach(b => twice(b, 'Wirklich löschen?', () => remove([b.dataset.del])));
    if ($('#u-all')) twice($('#u-all'), 'Wirklich alle Stücke löschen?', () => remove(xs.map(x => x.id)));
  };
  // Ausschnitt wählen: Rahmen an den Ecken ziehen oder ganz verschieben. Vorgeschlagen werden die gefundenen Notenzeilen
  const cut = async (blob, done) => {
    const o = KL.shots.origin(blob), dlg = $('#fotos'), whole = o.crop.join() === '0,0,1,1', full = whole ? blob : await KL.shots.shrink(o.file, o.turn), r = [...o.crop], url = URL.createObjectURL(full); let touched = false;
    dlg.innerHTML = `<h2>Ausschnitt wählen</h2><p class="soft" style="margin:4px 0 12px">Ziehe den Rahmen um die Noten, die geübt werden.</p><div class="cut"><img alt="Foto der Noten" src="${url}"><div class="rahmen">${['lo', 'ro', 'lu', 'ru'].map(k => `<i data-k="${k}"></i>`).join('')}</div></div><div class="row" style="justify-content:flex-end;margin-top:14px"><button id="c-all">Ganzes Foto</button><button id="c-no">Abbrechen</button><button class="main" id="c-ok">Übernehmen</button></div>`;
    const box = $('.cut', dlg), f = $('.rahmen', dlg), MIN = .06, draw = () => { f.style.left = r[0] * 100 + '%'; f.style.top = r[1] * 100 + '%'; f.style.width = (r[2] - r[0]) * 100 + '%'; f.style.height = (r[3] - r[1]) * 100 + '%'; };
    f.onpointerdown = e => {
      e.preventDefault(); touched = true; const k = e.target.dataset.k, q = box.getBoundingClientRect(), s = [...r], x = e.clientX, y = e.clientY; f.setPointerCapture(e.pointerId);
      f.onpointermove = m => {
        let dx = (m.clientX - x) / q.width, dy = (m.clientY - y) / q.height; const lim = (v, a, b) => Math.max(a, Math.min(b, v));
        if (!k) { dx = lim(dx, -s[0], 1 - s[2]); dy = lim(dy, -s[1], 1 - s[3]); r[0] = s[0] + dx; r[2] = s[2] + dx; r[1] = s[1] + dy; r[3] = s[3] + dy; }
        else { if (k[0] === 'l') r[0] = lim(s[0] + dx, 0, r[2] - MIN); else r[2] = lim(s[2] + dx, r[0] + MIN, 1); if (k[1] === 'o') r[1] = lim(s[1] + dy, 0, r[3] - MIN); else r[3] = lim(s[3] + dy, r[1] + MIN, 1); } draw();
      };
      f.onpointerup = f.onpointercancel = () => { f.onpointermove = null; };
    };
    const end = () => dlg.close(); dlg.onclose = () => { URL.revokeObjectURL(url); dlg.onclose = null; };
    $('#c-all').onclick = () => { touched = true; r.splice(0, 4, 0, 0, 1, 1); draw(); }; $('#c-no').onclick = end; $('#c-ok').onclick = () => { end(); done(o.turn, [...r]); };
    draw(); dlg.showModal();
    if (whole) KL.circles.upright(full).then(x => { if (!touched && dlg.open && box.isConnected && x.box && !x.turn) { r.splice(0, 4, ...x.box); draw(); } }, () => {});
  };
  // ---------- Takt für Takt: Takte auf dem Foto festlegen, Angaben bestätigen, dann Ton für Ton (im Import, guide) ----------
  const barsOf = plan => plan.flatMap(r => r.bars.slice(1).map((x1, i) => ({ page: r.page, y0: r.y0, y1: r.y1, x0: r.bars[i], x1 })));
  // Ausschnitt eines Takts mit etwas Umgebung für Hilfslinien und Fingersätze
  const snippet = async (box, d, i, whole) => {
    const c = document.createElement('canvas'), b = whole ? { ...whole, x0: whole.bars[0], x1: whole.bars.at(-1) } : barsOf(d.plan)[i], m = b && d.shots[b.page] && await createImageBitmap(d.shots[b.page]).catch(() => null); if (!box?.isConnected || (!whole && d.guide.i !== i)) return m?.close(); if (!m) { box.textContent = 'Das Foto ist auf diesem Gerät nicht mehr vorhanden.'; return; }
    const px = Math.min(.02, (b.x1 - b.x0) * .15), py = (b.y1 - b.y0) * .3, x = Math.max(0, b.x0 - px) * m.width, y = Math.max(0, b.y0 - py) * m.height, w = Math.min(1, b.x1 + px) * m.width - x, h = Math.min(1, b.y1 + py) * m.height - y, k = Math.min(3, 1100 / w);
    c.width = Math.round(w * k); c.height = Math.round(h * k); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(m, x, y, w, h, 0, 0, c.width, c.height); m.close(); c.setAttribute('role', 'img'); c.setAttribute('aria-label', whole ? 'Foto der ersten Zeile' : `Foto von Takt ${i + 1}`); c.onclick = () => box.classList.toggle('gross'); box.replaceChildren(c);
  };
  const planner = async d => {
    let sel = null, mode = '', job = null, left = false; const mid = l => [...l].sort((a, b) => a - b)[l.length >> 1];
    main.innerHTML = `<div class="wrap"><h1>Zeilen und Taktstriche</h1><p class="soft" style="max-width:68ch">Jeder blaue Rahmen ist eine Zeile mit allen Notensystemen, die du zusammen spielst. Die roten Striche trennen die Takte. Zieh sie zurecht, lösche falsche und füge fehlende ein.</p><div class="plan"></div><div class="row" id="p-act"></div><p class="soft" id="u-wait" role="status"></p><p class="err" id="i-err" role="alert"></p><div class="row"><button class="main" id="p-go">Weiter</button><button id="p-no">Zurück</button></div></div>`;
    main.scrollTop = 0; const wrap = $('.plan'), say = t => { if (wrap.isConnected && $('#u-wait')) $('#u-wait').textContent = t; }, tmp = document.createElement('div'); pictures(tmp, d.shots);
    const fs = [...tmp.children].map(m => { const f = document.createElement('figure'); f.append(m); return f; }); wrap.replaceChildren(...fs);
    $('#p-no').onclick = () => { left = true; job?.abort(); photo({ ...d, plan: undefined }); };
    const drag = (e, go, end) => { e.preventDefault(); e.stopPropagation(); const t = e.currentTarget, q = t.closest('figure').getBoundingClientRect(); t.setPointerCapture(e.pointerId); t.onpointermove = m => go((m.clientX - e.clientX) / q.width, (m.clientY - e.clientY) / q.height); t.onpointerup = t.onpointercancel = () => { t.onpointermove = t.onpointerup = t.onpointercancel = null; end(); }; };
    const draw = () => {
      $$('.zeile,.strich,.griff', wrap).forEach(x => x.remove()); let no = 0; const P = v => v * 100 + '%';
      for (const r of d.plan) {
        const f = fs[r.page], z = document.createElement('div'); z.className = 'zeile'; const size = () => Object.assign(z.style, { left: P(r.bars[0]), width: P(r.bars.at(-1) - r.bars[0]), top: P(r.y0), height: P(r.y1 - r.y0) }); size(); f.append(z); const parts = [];
        const place = () => { size(); parts.forEach(p => p()); }, first = no;
        r.bars.slice(0, -1).forEach((_, i) => { const b = document.createElement('b'); b.textContent = first + i + 1; z.append(b); parts.push(() => { b.style.left = P((r.bars[i] - r.bars[0]) / (r.bars.at(-1) - r.bars[0] || 1)); }); no++; });
        r.bars.forEach((_, i) => { const s = document.createElement('button'); s.className = 'strich' + (sel?.r === r && sel.i === i ? ' sel' : ''); s.setAttribute('aria-label', `Taktstrich ${i + 1}`); parts.push(() => Object.assign(s.style, { left: P(r.bars[i]), top: P(r.y0), height: P(r.y1 - r.y0) })); s.onpointerdown = e => { if (mode) return; const x0 = r.bars[i], lo = i ? r.bars[i - 1] + .01 : 0, hi = i < r.bars.length - 1 ? r.bars[i + 1] - .01 : 1; drag(e, dx => { r.bars[i] = Math.max(lo, Math.min(hi, x0 + dx)); place(); }, () => { sel = { r, i }; draw(); }); }; f.append(s); });
        for (const k of ['y0', 'y1']) { const g = document.createElement('button'); g.className = 'griff' + (sel?.r === r && sel.i === undefined ? ' sel' : ''); g.setAttribute('aria-label', k === 'y0' ? 'Oberer Rand der Zeile' : 'Unterer Rand der Zeile'); parts.push(() => Object.assign(g.style, { left: P((r.bars[0] + r.bars.at(-1)) / 2), top: P(r[k]) })); g.onpointerdown = e => { if (mode) return; const y = r[k]; drag(e, (_, dy) => { r[k] = k === 'y0' ? Math.max(0, Math.min(r.y1 - .02, y + dy)) : Math.min(1, Math.max(r.y0 + .02, y + dy)); place(); }, () => { sel = { r }; draw(); }); }; f.append(g); }
        place();
      }
      const B = (t, go, off) => { const b = document.createElement('button'); b.textContent = t; b.disabled = !!off; b.onclick = go; return b; }, set = m => () => { mode = mode === m ? '' : m; sel = null; draw(); };
      $('#p-act').replaceChildren(B(mode === 's' ? 'Tippe auf die Stelle im Foto' : 'Taktstrich einfügen', set('s'), !d.plan.length), B(mode === 'z' ? 'Tippe in die Mitte der Zeile' : 'Zeile einfügen', set('z')), ...(sel ? [sel.i === undefined ? B('Zeile löschen', () => { d.plan = d.plan.filter(x => x !== sel.r); sel = null; draw(); }) : B('Taktstrich löschen', () => { sel.r.bars.splice(sel.i, 1); sel = null; draw(); }, sel.r.bars.length < 3)] : []));
      $('#p-go').disabled = !d.plan.length || !!job; say(job ? $('#u-wait').textContent : d.plan.length ? `${no} ${no === 1 ? 'Takt' : 'Takte'} in ${d.plan.length} ${d.plan.length === 1 ? 'Zeile' : 'Zeilen'}.` : 'Ich habe keine Zeilen gefunden. Füge sie von Hand ein.');
    };
    fs.forEach((f, page) => { f.onclick = e => {
      if (!mode || job) return; const q = f.getBoundingClientRect(), x = (e.clientX - q.left) / q.width, y = (e.clientY - q.top) / q.height;
      if (mode === 'z') { const h = d.plan.length ? mid(d.plan.map(r => r.y1 - r.y0)) : .14, r = { page, y0: Math.max(0, y - h / 2), y1: Math.min(1, y + h / 2), bars: d.plan.length ? [mid(d.plan.map(r => r.bars[0])), mid(d.plan.map(r => r.bars.at(-1)))] : [.05, .95] }; d.plan.push(r); d.plan.sort((a, b) => a.page - b.page || a.y0 - b.y0); sel = { r }; }
      else { const r = d.plan.filter(r => r.page === page).sort((a, b) => Math.max(a.y0 - y, y - a.y1) - Math.max(b.y0 - y, y - b.y1))[0]; if (!r) return; r.bars.push(x); r.bars.sort((a, b) => a - b); sel = { r, i: r.bars.indexOf(x) }; }
      mode = ''; draw();
    }; });
    $('#p-go').disabled = true;
    if (!d.plan) { d.plan = []; for (const [page, b] of d.shots.entries()) { say(d.shots.length > 1 ? `Seite ${page + 1} von ${d.shots.length} wird angesehen …` : 'Zeilen und Taktstriche werden gesucht …'); let l = []; try { l = await KL.circles.layout(d.ink === false ? b : await KL.shots.plain(b)); } catch { /* dann von Hand */ } if (left || !wrap.isConnected) return; d.plan.push(...l.map(({ y0, y1, bars }) => ({ page, y0, y1, bars }))); } }
    draw();
    $('#p-go').onclick = async () => {
      const me = job = new AbortController(); mode = ''; sel = null; draw(); awake(true); let r = null, hint = '';
      try { if (!KL.photo.ready) throw Object.assign(new Error('Normale Noten liest nur die Webversion.'), { user: true }); const pages = []; for (const b of d.shots) pages.push(d.ink === false ? b : await KL.shots.plain(b)); if (job !== me || left) return; r = await KL.photo.read(pages, say, me.signal, true); }
      catch (e) { hint = (e.user ? e.message : 'Das Auslesen ist fehlgeschlagen.') + ' Du kannst die Töne trotzdem Takt für Takt selbst einfügen.'; }
      if (!P) awake(false); if (left || !wrap.isConnected) return; facts({ ...d, hint }, r);
    };
  };
  // Gelesene Takte den Takten auf dem Foto zuordnen: Zeile für Zeile, wenn die Zahl der Zeilen stimmt, sonst der Reihe nach
  const match = (plan, rows) => {
    let at = 0; const out = [], odd = []; rows.forEach((ms, page) => {
      const p = plan.filter(r => r.page === page), line = ms.length === p.length; let k = 0, all = ms.reduce((a, b) => a + b, 0);
      p.forEach((r, i) => { const n = r.bars.length - 1; for (let j = 0; j < n; j++) { if (line ? n !== ms[i] : true) odd.push(out.length + 1); out.push(line ? j < ms[i] ? at + k + j : null : k + j < all ? at + k + j : null); } k += line ? ms[i] : n; }); at += all;
    }); return { from: out, odd };
  };
  const KEYNAMES = ['C♭-Dur / as-Moll', 'G♭-Dur / es-Moll', 'D♭-Dur / b-Moll', 'A♭-Dur / f-Moll', 'E♭-Dur / c-Moll', 'B-Dur / g-Moll', 'F-Dur / d-Moll', 'C-Dur / a-Moll', 'G-Dur / e-Moll', 'D-Dur / h-Moll', 'A-Dur / fis-Moll', 'E-Dur / cis-Moll', 'H-Dur / gis-Moll', 'F♯-Dur / dis-Moll', 'C♯-Dur / ais-Moll'];
  // Angaben zum Stück bestätigen
  const facts = (d, r) => {
    const E = KL.edit, total = barsOf(d.plan).length, m = r ? match(d.plan, r.rows) : { from: Array(total).fill(null), odd: [] }; r ||= { midi: false, by: '', tempo: 80, key: 0, bars: [[1920, '4/4', 1]], tracks: [], roles: [], chords: [] };
    while (m.from.length < total) { m.from.push(null); m.odd.push(m.from.length); }
    const count = {}; for (const [, sig, c = 1] of r.bars) count[sig] = (count[sig] || 0) + c; const best = Object.keys(count).sort((a, b) => count[b] - count[a])[0], sig0 = E.METERS.includes(best) ? best : '4/4';
    const keepT = r.tracks.map((t, i) => [t, r.roles[i]]).filter(([, x]) => 'rls'.includes(x || '-')); for (const [h, name, clef] of [['r', 'Rechte Hand', 'g'], ['l', 'Linke Hand', 'f']]) if (!keepT.some(([, x]) => x === h)) keepT.push([{ name, clef, n: [] }, h]); else if (keepT.filter(([, x]) => x === h).length === 1) { const k = keepT.find(([, x]) => x === h); k[0] = { ...k[0], name }; }
    const src = { ...r, tracks: keepT.map(x => x[0]) }, roles = keepT.map(x => x[1]), first = E.remap(src, m.from, sig0), ns = first.tracks.flatMap(t => t.n.filter(n => n[1] < first.bars[0][0] - 20)), up = ns.length > 0 && Math.min(...ns.map(n => n[1])) > 20;
    const opt = (l, v) => l.map(([a, t]) => `<option value="${a}" ${String(a) === String(v) ? 'selected' : ''}>${t}</option>`).join(''), hand = h => keepT.findIndex(x => x[1] === h);
    main.innerHTML = `<div class="wrap"><h1>Angaben zum Stück</h1><p class="soft">Vergleiche mit dem Anfang des Blatts und berichtige, was nicht stimmt.</p>${d.hint ? `<p id="f-hint"><strong>${esc(d.hint)}</strong></p>` : ''}<div id="g-bild"></div>
      <div class="form"><label>Titel<input id="f-t" maxlength="80" value="${esc(d.title || '')}" placeholder="Name des Stücks"></label><label>Taktart<select id="f-sig">${opt(E.METERS.map(x => [x, x]), sig0)}</select></label><label>Tonart<select id="f-key">${opt(KEYNAMES.map((t, i) => [i - 7, `${t}${i === 7 ? ' (keine Vorzeichen)' : ` (${Math.abs(i - 7)} ${i < 7 ? '♭' : '♯'})`}`]), r.key)}</select></label><label>Erster Takt<select id="f-up">${opt([['', 'Voller Takt'], ['1', 'Auftakt']], up ? '1' : '')}</select></label>
      ${[['r', 'rechte'], ['l', 'linke']].map(([h, t]) => `<label>Schlüssel ${t} Hand<select id="f-${h}">${opt([['g', 'Violinschlüssel'], ['f', 'Bassschlüssel']], src.tracks[hand(h)].clef || (h === 'r' ? 'g' : 'f'))}</select></label>`).join('')}</div>
      <div class="row"><button class="main" id="f-go">Takt für Takt beginnen</button><button id="f-no">Zurück</button></div></div>`;
    main.scrollTop = 0; snippet($('#g-bild'), d, 0, d.plan[0]);
    $('#f-no').onclick = () => planner({ ...d, title: $('#f-t').value });
    $('#f-go').onclick = () => {
      const key = +$('#f-key').value, x = E.remap(src, m.from, $('#f-sig').value), { rows: _, doubt: __, ...base } = r;
      for (const h of ['r', 'l']) { const t = x.tracks[hand(h)], was = t.clef || (h === 'r' ? 'g' : 'f'), now = $('#f-' + h).value; if (was !== now) t.n = E.reclef(t.n, now === 'f' ? -12 : 12, r.key); t.clef = now; }
      if (key !== r.key) x.tracks.forEach(t => { t.n = E.rekey(t.n, r.key, key); });
      if (!!$('#f-up').value !== up) x.tracks = E.upbeat(x, !up);
      importer({ ...base, ...x, key, roles, doubt: [...new Set([...x.doubt, ...m.odd])].sort((a, b) => a - b), title: $('#f-t').value.trim() || 'Mein Stück', shots: d.shots, photos: d.shots.length, plan: d.plan, guide: { on: true, i: 0, ok: [] }, newId: d.newId, ...(d.id && { id: d.id }) });
    };
  };
  // Fotografierte Seiten: auslesen oder nur als Bild speichern
  const photo = d => {
    d.newId ??= 'own-' + Date.now(); let job = null;
    main.innerHTML = `<div class="wrap"><h1>${d.id ? 'Stück bearbeiten' : 'Fotografierte Noten'}</h1><div class="form"><label>Titel<input id="u-title" value="${esc(d.title)}" maxlength="80" placeholder="Name des Stücks"></label><label>Art der Noten<select id="u-kind"><option value="">Automatisch erkennen</option><option value="k">Kreise auf Linien</option><option value="n">Normale Noten</option></select></label></div>
      <div class="shots edit" id="u-shots"></div><div class="row" id="u-act"><label class="btn pick">Weitere Seite<input type="file" accept="image/*" ${touch ? 'capture="environment"' : 'multiple'}></label></div>
      <label class="check"><input type="checkbox" id="u-ink" checked><span>Farbige Handnotizen vor dem Lesen ausblenden</span></label>
      <p class="soft" id="u-wait" role="status">${esc(d.note || '')}</p><p class="err" id="i-err" role="alert"></p>
      <div class="row"><button class="main" id="u-read">Noten auslesen</button><button id="u-guide">Takt für Takt durchgehen</button>${U ? '<button id="u-save">Nur als Foto speichern</button>' : ''}<button id="u-no">Abbrechen</button></div>
      <p class="soft" style="margin-top:14px;max-width:68ch">${U ? 'Ausgelesene Noten kann die App beim Üben prüfen. Als Foto gespeichert zeigt sie die Seite nur an.' : 'Vergleiche das Ergebnis danach mit deinen Noten. Falsche Töne kannst du antippen und berichtigen.'} Bei Blättern mit vielen Handnotizen hilft „Takt für Takt durchgehen“: Du bestätigst jeden Ton neben dem Foto.<span id="u-size"></span></p></div>`;
    const err = t => { if ($('#i-err')) $('#i-err').textContent = t; }, draw = () => { pictures($('#u-shots'), d.shots); $$('#u-shots img').forEach((m, i) => { 
      const f = document.createElement('figure'), row = document.createElement('div'), B = (t, go) => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-label', `Seite ${i + 1}: ${t}`); b.onclick = () => { if (!job) go(); }; row.append(b); }, swap = async (turn, crop) => { const old = d.shots[i], b = await KL.shots.shrink(KL.shots.origin(old).file, turn, crop), at = d.shots.indexOf(old); if (at >= 0) { d.shots[at] = b; if ($('#u-shots')) draw(); } };
      m.replaceWith(f); row.className = 'row'; f.append(m, row);
      B('Zuschneiden', () => cut(d.shots[i], swap)); B('Drehen', () => { const o = KL.shots.origin(d.shots[i]), [a, b, c, e] = o.crop; swap((o.turn + 1) % 4, [1 - e, a, 1 - b, c]); }); B('Entfernen', () => { d.shots.splice(i, 1); draw(); });
    }); if ($('#u-save')) $('#u-save').disabled = !d.shots.length; $('#u-read').disabled = $('#u-guide').disabled = !d.shots.length; };
    const title = () => $('#u-title').value.trim(); draw(); main.scrollTop = 0;
    if (KL.photo.ready) KL.photo.loaded().then(x => { if (!x && $('#u-size')) $('#u-size').textContent = ` Beim ersten Auslesen normaler Noten lädt die App rund ${KL.photo.MB} MB, am besten im WLAN. Für Kreise braucht es das nicht.`; });
    $('#u-act input').onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; err(''); try { for (const f of fs) d.shots.push(await KL.shots.add(f)); if ($('#u-shots')) draw(); } catch (x) { err(x.user ? x.message : 'Dieses Bild liess sich nicht lesen.'); } };
    $('#u-no').onclick = () => { job?.abort(); editor(); };
    if ($('#u-save')) $('#u-save').onclick = async () => {
      job?.abort(); const x = { id: d.id || d.newId, title: title() || 'Stück vom ' + new Date().toLocaleDateString('de-CH'), photos: d.shots.length };
      if (!await KL.shots.put(shotKey(x.id), d.shots)) return err('Das Foto liess sich nicht speichern. Vielleicht ist der Speicher des Geräts voll oder es ist ein privates Fenster.');
      S.own = d.id ? S.own.map(o => o.id === x.id ? x : o) : [...S.own, x]; save(); manage(`„${x.title}“ ist gespeichert.`);
    };
    $('#u-guide').onclick = () => { job?.abort(); planner({ ...d, title: title(), ink: $('#u-ink').checked }); };
    $('#u-read').onclick = async () => {
      const me = job = new AbortController(), b = $('#u-read'); b.disabled = true; err(''); awake(true);
      try {
        const say = t => { if (job === me && $('#u-wait')) $('#u-wait').textContent = t; }, user = m => { throw Object.assign(new Error(m), { user: true }); }, kind = $('#u-kind').value; let r = null;
        // Zuerst nach Kreisen schauen, das geht schnell; der grosse Notenleser kommt nur für normale Noten
        const seen = kind === 'n' ? null : await KL.circles.read(d.shots, say); if (job !== me) return;
        if (seen && (kind === 'k' || seen.every(p => p.circles))) { const i = seen.findIndex(p => !p.rows.length); if (i >= 0) user(`Auf ${seen.length > 1 ? `Seite ${i + 1}` : 'dem Foto'} habe ich keine Kreise auf Notenlinien erkannt. Fotografiere näher, gerade von oben und bei gutem Licht.`); r = KL.circles.piece(KL.circles.sheet(seen)); }
        else if (!KL.photo.ready) user('Kreisnoten habe ich nicht erkannt. Normale Noten liest nur die Webversion.');
        if (!r) { const pages = []; for (const b of d.shots) pages.push($('#u-ink')?.checked ? await KL.shots.plain(b) : b); if (job !== me) return; r = await KL.photo.read(pages, say, me.signal); } if (job !== me || !$('#u-read')) return;
        importer({ ...r, title: title() || 'Mein Stück', shots: d.shots, photos: d.shots.length, newId: d.newId, ...(d.id && { id: d.id }) });
      } catch (e) { if (job === me && $('#u-read')) { err((e.user ? e.message : 'Die Noten liessen sich nicht auslesen.') + (U ? ' Du kannst die Seite trotzdem als Foto speichern.' : '')); $('#u-wait').textContent = ''; b.disabled = false; } }
      if (job === me) { job = null; if (!P) awake(false); }
    };
  };
  addEventListener('hashchange', () => KL.photo.stop());
  const showShots = async piece => { const d = $('#fotos'); d.innerHTML = `<div class="shots"></div><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="main">Schliessen</button></div>`; $('button', d).onclick = () => d.close(); d.showModal(); pictures($('.shots', d), await KL.shots.get(shotKey(piece.id))); };
  // Üben ab Foto: Noten anzeigen und Zeit zählen, ohne Prüfung
  const sheet = async piece => {
    setPreview(null); const el = document.createElement('div'); el.className = 'practice foto'; main.replaceChildren(el); $$('#nav a').forEach(a => a.classList.remove('on'));
    el.innerHTML = `<div class="bar"><button id="back" class="sq ic i-back" title="Zurück">Zurück</button><div class="grow"><h2>${esc(piece.title)}</h2></div></div><div></div><div class="sheet"><div class="shots"></div></div>`; $('#back').onclick = () => route();
    P = { on() {}, off() {}, toggle() {}, redraw() {}, halt() {}, tick() { if (document.hidden || Date.now() - lastInput > 9e4) return; S.log[day()] = (S.log[day()] || 0) + 1; practised(piece.id); if (S.log[day()] % 5 === 0) save(); }, destroy() { awake(false); P = null; save(); } };
    lastInput = Date.now(); awake(true); const pages = await KL.shots.get(shotKey(piece.id)); if (el.isConnected) pictures($('.shots', el), pages);
  };
  const minutes = () => {
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; }), mon = new Date(); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    const wk = Object.entries(S.log).filter(([d]) => d >= day(mon)), top = Math.max(30 * 60, ...days.map(d => S.log[day(d)] || 0)), xs = own();
    main.innerHTML = `<div class="wrap"><h1>Fortschritt</h1><div class="stats"><div><b>${Math.round(wk.reduce((a, x) => a + x[1], 0) / 60)} min</b>diese Woche</div><div><b>${wk.filter(x => x[1] >= 300).length}</b>Übungstage diese Woche</div><div><b>${xs.length}</b>${xs.length === 1 ? 'aktuelles Stück' : 'aktuelle Stücke'}</div></div>
      <h2>Minuten pro Tag, letzte zwei Wochen</h2><div class="week">${days.map(d => { const s = S.log[day(d)] || 0; return `<div>${s >= 30 ? Math.max(1, Math.round(s / 60)) : ''}<i class="${s ? '' : 'nil'}" style="height:${s / top * 100}px"></i>${d.getDate()}.</div>`; }).join('')}</div>
      ${xs.length ? `<h2 style="margin-bottom:12px">Aktuelle Stücke</h2>${rows(xs, i => { const l = (S.prog[i.id]?.runs || []).at(-1); return `<span class="soft">${l ? `Zuletzt ${l.s} % richtig` : ''}</span>`; })}` : ''}</div>`;
  };

  // Bildschirm anlassen: Spielen am Klavier zählt für das Gerät nicht als Eingabe
  let lock = null, wantLock = false;
  const awake = async on => {
    wantLock = on;
    try { if (on && !lock && !document.hidden) { const l = lock = await navigator.wakeLock.request('screen'); l.addEventListener('release', () => { if (lock === l) lock = null; }); if (!wantLock) l.release(); } else if (!on) lock?.release(); } catch { lock = null; }
  };
  // Android hält die App im Hintergrund offen: nach einer längeren Pause neu fragen, wer übt
  let left = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { left = Date.now(); return save(); } if (left && Date.now() - left > 30 * 60e3 && KL.profiles.list().length > 1) return KL.profiles.use(null); if (wantLock) awake(true); if (audio.ctx) audio.start().catch(() => {}); });

  // ---------- Üben ----------
  const practice = (piece, { lesson: inLesson = false, cfg } = {}) => {
    P?.destroy(); setPreview(null); audio.start().catch(() => {}); MI.state === 'idle' && MI.connect();
    if (piece.sheet) return sheet(piece);
    const n = piece.bars.length, isRead = piece.cat === 'read';
    const st = isRead ? 4 : Math.min(stageFor(piece, stageOf(piece.id)), 5);
    // Temposteigerung: Zieltempo je Stück, ein und aus für alle; in der Unterricht-Version erst auf Wunsch. Blattspiel bekommt nach jedem Spiel ein neues Blatt.
    const goal = () => isRead || !(S.set.ramp ?? !U) ? 0 : S.goal[piece.id] ?? 1;
    const stageCfg = (s, speed) => { const play = STAGES[s].mode === 'play' && !isRead; speed ??= play && goal() ? rampStart(stageOf(piece.id), goal()) : STAGES[s].speed; return { stage: play ? stageAt(speed) : s, hands: STAGES[s].hands, mode: STAGES[s].mode, speed, from: 0, to: n - 1 }; };
    const c = cfg || (U ? free(piece, n) : stageCfg(st));
    const pace = v => { c.speed = v; c.stage = !U && c.mode === 'play' && c.hands === 'rl' && c.from === 0 && c.to === n - 1 ? stageAt(v) : null; };
    const all = flatten(piece), ST = starts(piece); let view, notes, run = null, timer, raf, demo = false, dead = false, fails = 0, onward = null, wait;
    const ms = all.map(x => x.midi), lo = Math.min(36, ...ms), hi = Math.max(84, ...ms); setKeys(lo < 36 ? Math.max(21, lo - lo % 12) : 36, hi > 84 ? Math.min(108, Math.ceil(hi / 12) * 12) : 84);
    const el = document.createElement('div'); el.className = 'practice'; main.replaceChildren(el);
    $$('#nav a').forEach(a => a.classList.remove('on'));
    const p0 = () => KL.pulse(piece.bars[c.from]);
    // Das Klavier kennt nur ganze Schläge pro Minute, die App richtet sich dann danach
    const bpm = () => R.on ? Math.min(500, Math.max(10, Math.round(piece.tempo * c.speed / p0()))) * p0() : Math.round(piece.tempo * c.speed), spb = () => 60 / bpm();
    const L = inLesson ? lesson() : null, block = L?.blocks[L.i];

    const chrome = () => {
      el.innerHTML = `<div class="bar"><button id="back" class="sq ic i-back" title="Zurück">Zurück</button><div class="grow"><h2>${esc(piece.title)}${piece.sub ? `<span>, ${esc(piece.sub)}</span>` : ''}</h2>${L ? '<span id="clock" class="soft"></span>' : ''}<span id="msg" aria-live="polite"></span><span id="hint" class="soft">${esc(piece.hint || '')}</span></div>${piece.def?.photos ? '<button id="shot">Foto</button>' : ''}<button id="more" aria-expanded="false" aria-controls="opts">Optionen</button><button id="demo" class="ic i-ear">Vorspielen</button><button id="run" class="main ic"></button>${L ? `<button id="next">${L.i + 1 < L.blocks.length ? 'Nächster Baustein' : 'Lektion beenden'}</button>` : ''}</div>
        <div class="bar opts" id="opts"><span class="seg" role="group" aria-label="Hände">${[['r', 'Rechts'], ['l', 'Links'], ['rl', 'Beide']].map(([k, t]) => `<button data-h="${k}" class="${c.hands === k ? 'on' : ''}" aria-pressed="${c.hands === k}">${t}</button>`).join('')}</span>
        <span class="seg" role="group" aria-label="Modus">${[['wait', 'App wartet'], ['play', 'Durchspielen']].map(([k, t]) => `<button data-mode="${k}" class="${c.mode === k ? 'on' : ''}" aria-pressed="${c.mode === k}">${t}</button>`).join('')}</span>
        <label>Tempo <select id="spd">${[...new Set([.4, .5, .6, .7, .8, .9, 1, 1.1, 1.2, c.speed])].sort().map(s => `<option value="${s}" ${s === c.speed ? 'selected' : ''}>${Math.round(piece.tempo * s / KL.pulse(piece.bars[0]))} (${Math.round(s * 100)} %)</option>`).join('')}</select></label>
        ${c.mode === 'play' && !isRead ? `<label>Steigern bis <select id="goal"><option value="0">Aus</option>${[.6, .7, .8, .9, 1, 1.1, 1.2].map(s => `<option value="${s}" ${s === goal() ? 'selected' : ''}>${Math.round(s * 100)} %</option>`).join('')}</select></label>` : ''}
        <label>Takte <select id="from" aria-label="Von Takt">${piece.bars.map((_, i) => `<option value="${i}" ${i === c.from ? 'selected' : ''}>${i + 1}</option>`).join('')}</select> bis <select id="to" aria-label="Bis Takt">${piece.bars.map((_, i) => `<option value="${i}" ${i === c.to ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
        <label>Tastenhilfe <select id="help">${[['auto', 'Automatisch'], ['on', 'Immer'], ['err', 'Nur bei Fehlern'], ['off', 'Aus']].map(([k, t]) => `<option value="${k}" ${S.set.help === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        ${c.mode === 'play' ? `<label><input type="checkbox" id="metro" ${S.set.metro ? 'checked' : ''}>Metronom${R.on ? R.grid(piece, c.from, c.to) ? ' (Klavier)' : ' (App, wegen Taktwechsel)' : ''}</label>${piece.backing || piece.back ? `<label><input type="checkbox" id="mel" ${S.set.melody ? 'checked' : ''}>${piece.back ? 'Übrige Stimmen' : 'Melodie'} mitspielen</label>` : ''}` : ''}</div>
        <div class="sheet"><div id="score"></div><div id="cursor" hidden></div></div><div id="count" aria-hidden="true"></div>`;
      const set = f => { stop(); c.stage = null; f(); if (U && !cfg?.whole) entry(piece.id).cfg = { hands: c.hands, mode: c.mode, speed: c.speed, from: c.from, to: c.to }; chrome(); draw(); };
      const more = on => { el.classList.toggle('open', on); $('#more').setAttribute('aria-expanded', on); }; more(el.classList.contains('open'));
      $('#more').onclick = () => more(!el.classList.contains('open'));
      $('#back').onclick = () => { route(); }; if (L) $('#next').onclick = () => startBlock(L.i + 1);
      $$('[data-h]', el).forEach(b => b.onclick = () => set(() => { c.hands = b.dataset.h; }));
      $$('[data-mode]', el).forEach(b => b.onclick = () => set(() => { const change = c.mode !== b.dataset.mode; c.mode = b.dataset.mode; if (change && c.mode === 'play' && goal()) pace(rampStart(stageOf(piece.id), goal())); }));
      if ($('#goal')) $('#goal').onchange = e => set(() => { const g = +e.target.value; S.set.ramp = g > 0; if (g) S.goal[piece.id] = g; save(); pace(g && c.speed >= g ? rampStart(stageOf(piece.id), g) : c.speed); });
      $('#spd').onchange = e => set(() => { c.speed = +e.target.value; });
      $('#from').onchange = e => set(() => { c.from = +e.target.value; c.to = Math.max(c.to, c.from); });
      $('#to').onchange = e => set(() => { c.to = +e.target.value; c.from = Math.min(c.to, c.from); });
      $('#help').onchange = e => { S.set.help = e.target.value; save(); show(); };
      if ($('#metro')) $('#metro').onchange = e => { S.set.metro = e.target.checked; save(); };
      if ($('#mel')) $('#mel').onchange = e => { S.set.melody = e.target.checked; save(); };
      if ($('#shot')) $('#shot').onclick = () => showShots(piece);
      $('#demo').onclick = () => demo ? (stop(), begin()) : playDemo(); $('#run').onclick = () => P.toggle(); clock();
    };
    const msg = t => { const m = $('#msg'); if (m) m.textContent = t; };
    const runBtn = () => { const b = $('#run'); if (!b) return; b.textContent = c.mode === 'wait' ? 'Von vorn' : run && !demo ? 'Stopp' : touch ? 'Start' : 'Start (Leertaste)'; b.className = `main ic i-${c.mode === 'wait' ? 'again' : run && !demo ? 'stop' : 'play'}`; const d = $('#demo'); d.textContent = demo ? 'Stopp' : 'Vorspielen'; d.className = `ic i-${demo ? 'stop' : 'ear'}`; };
    const clock = () => { const k = $('#clock'); if (k && block) k.textContent = `${CAT[block.cat]}: ${Math.floor(block.sec / 60)}:${String(Math.floor(block.sec % 60)).padStart(2, '0')} von ${block.min} min`; };
    const draw = async () => {
      await KL.score.ready; if (dead) return;
      view = KL.score.render($('#score'), piece, { from: c.from, to: c.to, hands: c.hands, fingers: S.set.fingers });
      notes = select(all, c.hands, c.from, c.to); begin(); R.set(Math.round(bpm() / p0()), R.grid(piece, c.from, c.to)?.code ?? 0);
    };
    // Hilfe verblasst: beim Lernen sichtbar, im Tempo nur nach Fehlern
    const helpMode = () => S.set.help !== 'auto' ? S.set.help : c.mode === 'wait' && !isRead ? 'on' : 'err';
    const paint = (ns, on = true) => ns.forEach(x => { mark(x.midi, 'h' + x.hand, on); label(x.midi, on ? KL.deName(x.midi) + (S.set.fingers && x.finger ? ' ' + x.finger : '') : x.midi % 12 === 0 ? 'C' : ''); });
    const follow = t => { const p = view.pos(t), s = $('.sheet'), cur = $('#cursor'), sc = $('#score'); cur.hidden = false; cur.style.height = p.h - 46 + 'px'; cur.style.transform = `translate(${p.x + sc.offsetLeft - 1}px,${p.y + 34}px)`;
      const want = Math.max(0, p.y - (s.clientHeight - p.h) / 2 + 10); if (follow.y !== want) { follow.y = want; s.scrollTo({ top: want }); } };
    const cls = (x, k) => { const e = view.el(x); if (!e) return; e.classList.remove('now', 'hl', 'ok'); if (!e.classList.contains('bad') || k === 'bad') e.classList.add(k); if (k === 'now' && x.hand === 'l') e.classList.add('hl'); };

    const show = () => { // aktuelle Stelle im Warte-Modus
      if (!run || c.mode !== 'wait' || demo) return;
      resetKeys(); const s = run.step; if (!s) return;
      s.notes.forEach(x => { cls(x, 'now'); if (run.fresh.has(x.midi)) mark(x.midi, 'good'); });
      if (helpMode() === 'on' || (helpMode() === 'err' && s.errors)) paint(s.notes);
      follow(s.t);
    };
    const begin = () => {
      stop(); view.clear(); resetKeys(); follow.y = null;
      if (!notes.length) { msg('In diesem Bereich hat diese Hand Pause.'); runBtn(); $('#run').disabled = true; return; }
      if (c.mode === 'wait') { run = new Wait(notes); msg(''); show(); } else { $('#cursor').hidden = true; msg(''); $('.sheet').scrollTop = 0; }
      runBtn();
    };
    const stop = () => { clearInterval(wait); onward = null; clearInterval(timer); cancelAnimationFrame(raf); audio.hush(); R.stop(); roll.me = null; run = null; demo = false; const k = $('#count'); if (k) k.textContent = ''; $('.result')?.remove(); resetKeys(); };

    // Gemeinsamer Zeitgeber für Durchspielen und Vorspielen
    const roll = async ({ countIn, sounding, click, piano = false, onTick, onEnd }) => {
      const me = roll.me = {}; await audio.start(); if (dead || roll.me !== me) return;
      const b0 = ST[c.from], end = ST[c.to + 1], sp = spb(); if (piano) R.prepare();
      const t0 = audio.ctx.currentTime + (piano ? .4 : .15) + countIn * sp - b0 * sp; // Zeit von Schlag 0
      const clicks = [], cp = p0(); for (let k = 0; k * cp < countIn - 1e-6; k++) clicks.push([b0 - countIn + k * cp, !k]);
      for (let i = c.from; i <= c.to; i++) { const p = KL.pulse(piece.bars[i]); for (let k = 0; ST[i] + k * p < ST[i + 1] - 1e-6; k++) clicks.push([ST[i] + k * p, !k]); }
      let ci = 0, si = 0; const q = [...sounding].sort((a, b) => a.t - b.t);
      // Metronom im Klavier: Es startet auf einer Eins und läuft im selben Tempo weiter. Bis es läuft, klickt die App.
      const perfAt = b => performance.now() + (t0 + b * sp - audio.heard()) * 1000, free = piano && !R.grid(piece, c.from, c.to).code;
      const pulseAt = (b, strong, want) => { if (piano && want && !R.running && (strong || free)) R.start(perfAt(b)); else if (R.running && !want) R.stop(perfAt(b) - 40); if (want && !R.running) audio.click(t0 + b * sp, strong); };
      const pump = () => { const lim = audio.ctx.currentTime + .15;
        for (; ci < clicks.length && t0 + clicks[ci][0] * sp < lim; ci++) pulseAt(...clicks[ci], clicks[ci][0] < b0 || click());
        if (R.running && t0 + end * sp < lim) R.stop(perfAt(end) - 40);
        for (; si < q.length && t0 + q[si].t * sp < lim; si++) audio.note(q[si].midi, q[si].v || 72, t0 + q[si].t * sp, q[si].d * sp * .95); };
      timer = setInterval(() => { pump(); tick(); }, 25);
      const tick = () => { if (dead || roll.me !== me) return; const s = audio.heard() - t0, b = s / sp; onTick(b, s); if (b > end + .5) { clearInterval(timer); cancelAnimationFrame(raf); onEnd(); } };
      return perf => audio.heard(perf) - t0;
    };
    // Strich bei jedem Bild neu setzen. Die Bilduhr führt, die Audiouhr zieht sie sanft nach: Deren Angaben springen je nach Gerät um einige ms.
    const cursorFrame = song => { const sp = spb(), b0 = ST[c.from], b1 = ST[c.to + 1] - .001; let off = null;
      const loop = at => { raf = requestAnimationFrame(loop); const o = song(at) - at / 1000; off = off === null || Math.abs(o - off) > .08 ? o : off + (o - off) * .05; follow(Math.max(b0, Math.min((at / 1000 + off) / sp, b1))); };
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
    const startPlay = async () => {
      stop(); el.classList.remove('open'); view.clear(); follow.y = null; const g = new Play(notes, spb()); run = g; runBtn(); msg('');
      const back = piece.back ? S.set.melody ? piece.back.filter(x => x.bar >= c.from && x.bar <= c.to) : [] : piece.backing && S.set.melody ? flatten({ ...piece, bars: piece.backing.map(r => ({ r, l: [] })) }).filter(x => x.bar >= c.from && x.bar <= c.to).map(x => ({ ...x, v: 80 })) : [];
      const b0 = ST[c.from], pu = KL.pulse(piece.bars[c.from]); let shown = -1;
      const toSong = await roll({ countIn: piece.ts, sounding: back, click: () => S.set.metro, piano: R.on && !!R.grid(piece, c.from, c.to),
        onTick: (b, s) => { const k = $('#count'); if (k) k.textContent = b < b0 - .02 && b > b0 - piece.ts - .2 ? Math.max(1, Math.floor((b - b0 + piece.ts) / pu + 1.02)) : '';
          g.missedUntil(s).forEach(x => cls(x, 'bad'));
          if (helpMode() === 'on') { const i = notes.findIndex(x => x.t >= b - .1); if (i >= 0 && notes[i].t !== shown) { shown = notes[i].t; resetKeys(); paint(notes.filter(x => x.t === shown)); } } },
        onEnd: () => finish(g.result()) });
      g.time = toSong; if (run === g) cursorFrame(toSong);
    };
    const playDemo = async () => {
      stop(); view.clear(); follow.y = null; demo = true; runBtn(); msg('Hör zu und verfolge die Noten.'); const me = run = {}; const lit = new Set();
      const toSong = await roll({ countIn: 0, sounding: notes, click: () => false, onTick: b => { notes.forEach(x => { const on = b >= x.t && b < x.t + x.d * .92; if (on && !lit.has(x)) { lit.add(x); cls(x, 'now'); paint([x]); } if (!on && lit.has(x)) { lit.delete(x); view.el(x)?.classList.remove('now', 'hl'); if (![...lit].some(y => y.midi === x.midi)) paint([x], false); } }); }, onEnd: () => begin() });
      if (run === me && toSong) cursorFrame(toSong);
    };

    const finish = res => {
      clearInterval(timer); cancelAnimationFrame(raf); audio.hush(); R.stop(); run = null; runBtn(); $('#cursor').hidden = true; resetKeys(); msg(''); el.classList.remove('open');
      const full = c.from === 0 && c.to === n - 1, ok = res.score >= PASS, p = S.prog[piece.id] ??= { stage: stageOf(piece.id), runs: [] };
      p.last = Date.now(); p.runs = [...(p.runs || []), { d: day(), s: res.score, st: c.stage }].slice(-30);
      const staged = full && c.stage !== null;
      if (ok && staged) { if (isRead) p.passes = (p.passes || 0) + 1; else p.stage = Math.max(p.stage, stageFor(piece, c.stage + 1)); }
      const climbing = c.mode === 'play' && goal() > 0, faster = climbing && ok ? rampNext(c.speed, goal()) : null, due = L && block.sec >= block.min * 60;
      if (isRead) S.readN++; save(); fails = ok ? 0 : fails + 1;
      const weak = weakSpot(res, c.from, c.to), go = (s, speed) => practice(piece, { lesson: inLesson, cfg: stageCfg(s, speed) });
      const facts = res.mode === 'wait' ? [`${res.clean} von ${res.total} Stellen auf Anhieb richtig`, res.wrong ? `${res.wrong} falsche ${res.wrong === 1 ? 'Taste' : 'Tasten'}` : 'kein falscher Ton']
        : [`${res.hit} von ${res.total} Tönen getroffen`, `${res.wrong} falsch`, `${res.missed} ausgelassen`, `${res.inTime} % der Treffer im Takt`];
      const uneven = res.mode === 'play' && res.hit ? res.early > res.hit * .25 && res.early > res.late ? 'Du kommst oft zu früh. Atme mit dem Metronom und lass die Töne länger liegen.' : res.late > res.hit * .25 ? `Du kommst im Mittel ${res.median} ms zu spät. Schau in den Noten eine Stelle voraus. Fühlt es sich genau an, gleiche den Zeitversatz in den Einstellungen aus.` : '' : '';
      const nextS = isRead ? null : staged ? stageFor(piece, c.stage + 1) : Math.min(p.stage, 5);
      const B = [];
      if (faster) {
        onward = async () => { stop(); pace(faster); chrome(); await draw(); if (!dead) startPlay(); };
        B.push([`Weiter mit ${Math.round(faster * 100)} %`, () => onward?.()]);
      }
      if (U) { // Vorschläge, aber kein vorgegebener Weg
        const again = ['Nochmal', () => { c.mode === 'play' ? startPlay() : begin(); }], whole = cfg?.whole;
        if (whole) B.push(['Zurück zum ganzen Stück', () => practice(piece, {})]);
        if (whole && !ok) B.unshift(again); else B.push(again);
        if (!ok && c.mode === 'play' && c.speed > .45) B.push(['Etwas langsamer', () => { stop(); c.speed = Math.round((c.speed - .1) * 10) / 10; chrome(); draw(); }]);
        if (weak) B.push([`Takte ${weak[0] + 1} und ${weak[1] + 1} üben`, () => practice(piece, { cfg: { stage: null, hands: c.hands, mode: 'wait', speed: c.speed, from: weak[0], to: weak[1], whole: true } })]);
      } else if (faster) { /* schon oben */ }
      else if (isRead) B.push(['Neues Blatt', () => practice(getItem('blatt'), { lesson: inLesson })]);
      else if (cfg?.back !== undefined && ok) B.push(['Zurück zum ganzen Stück', () => go(cfg.back, cfg.backSpeed)]);
      else if (ok && nextS < 6 && !(climbing && full && c.hands === 'rl' && c.speed >= 1)) { const named = staged || (climbing && full && c.hands === 'rl'); B.push([named ? 'Weiter: ' + STAGES[nextS].name : 'Ganzes Stück üben', () => go(nextS, named ? STAGES[nextS].speed : undefined)]); }
      if (!U && !ok && fails >= 2 && c.mode === 'play' && c.speed > .45) B.push(['Etwas langsamer', () => { stop(); const v = Math.round((c.speed - .1) * 10) / 10; if (goal()) pace(v); else { c.speed = v; c.stage = null; } chrome(); draw(); }]);
      if (!U && weak && !isRead) B.push([`Takte ${weak[0] + 1} und ${weak[1] + 1} üben`, () => practice(piece, { lesson: inLesson, cfg: { stage: null, hands: c.hands, mode: 'wait', speed: c.speed, from: weak[0], to: weak[1], back: c.stage ?? cfg?.back ?? Math.min(p.stage, 5), backSpeed: climbing && full && c.hands === 'rl' ? c.speed : c.stage === null ? cfg?.backSpeed : undefined } })]);
      if (!U) B.push(['Nochmal', () => { c.mode === 'play' ? startPlay() : begin(); }]);
      if (due) B.unshift([L.i + 1 < L.blocks.length ? 'Nächster Baustein' : 'Lektion beenden', () => startBlock(L.i + 1)]);
      const r = document.createElement('section'); r.className = 'result'; r.setAttribute('aria-label', 'Auswertung');
      r.innerHTML = `<b>${res.score} %</b><div><h2>${faster ? `Das sitzt, weiter mit ${Math.round(faster * 100)} % Tempo` : ok && climbing && c.speed >= goal() && nextS < 6 ? 'Zieltempo erreicht' : ok ? staged && !isRead && nextS >= 6 ? 'Stück geschafft' : 'Das sitzt' : res.score >= 60 ? U ? 'Schon fast' : 'Fast, ab 85 % geht es weiter' : 'Das braucht noch etwas Zeit'}</h2><p>${facts.join(', ')}.${uneven ? ' ' + uneven : ''}</p><div class="heat" role="img" aria-label="Fehler pro Takt">${Array.from({ length: c.to - c.from + 1 }, (_, i) => { const x = res.bars[c.from + i], q = x ? x.bad / x.total : 0; return `<i class="${q >= .4 ? 'x' : q > 0 ? 'm' : ''}">${c.from + i + 1}</i>`; }).join('')}</div></div><div class="row">${B.map((b, i) => `<button class="${i ? '' : 'main'}">${b[0]}</button>`).join('')}</div>`;
      el.append(r); $$('.row button', r).forEach((b, i) => b.onclick = B[i][1]); $('.row button', r).focus();
      if (faster && !due) { // Hände bleiben am Klavier: Das Stück startet von selbst schneller. Ist die Zeit des Bausteins um, entscheidet der Spieler.
        const b = $('.row button', r), name = b.textContent, halt = document.createElement('button'); let left = 6;
        const hold = () => { clearInterval(wait); b.textContent = name; halt.remove(); };
        const step = () => { if (document.hidden || $('#settings').open || el.classList.contains('open')) return hold(); if (!--left) return onward(); b.textContent = `${name} (${left})`; };
        halt.textContent = 'Anhalten'; halt.onclick = () => { hold(); b.focus(); }; b.after(halt); step(); if (halt.isConnected) wait = setInterval(step, 1000);
      }
    };

    P = {
      on(m, perf) {
        if (!run || demo) return;
        if (c.mode === 'wait') {
          const r = run.on(m), w = run;
          if (r.type === 'ok') mark(m, 'good');
          else if (r.type === 'wrong') { mark(m, 'wrong'); w.step.notes.forEach(x => cls(x, 'bad')); const need = w.step.notes.filter(x => !w.fresh.has(x.midi)); msg(`${KL.deName(m)} gespielt, gesucht ${need.length > 1 ? 'sind' : 'ist'} ${need.map(x => KL.deName(x.midi)).join(', ')}.`); if (helpMode() !== 'off') paint(need); }
          else if (r.type === 'step') { r.steps.forEach(s => s.notes.forEach(x => cls(x, s.errors ? 'bad' : 'ok'))); msg(''); if (w.done) finish(w.result()); else show(); }
        } else if (run.time) {
          const r = run.on(m, run.time(perf) - (S.set[lagKey()] || 0) / 1000);
          if (r.type === 'ok') { cls(r.note, 'ok'); mark(m, 'good'); setTimeout(() => mark(m, 'good', false), 200); }
          else if (r.type === 'wrong') mark(m, 'wrong');
        }
      },
      off(m) { if (run && !demo && c.mode === 'wait') { run.off(m); mark(m, 'good', false); if (helpMode() === 'on') paint(run.step?.notes.filter(x => x.midi === m) || []); } },
      toggle() { if (!view || !notes?.length) return; if (onward) return onward(); if (c.mode === 'wait') begin(); else if (run && !demo) begin(); else startPlay(); },
      redraw(all) { if (all) chrome(); draw(); },
      halt() { stop(); },
      tick() { if (document.hidden || Date.now() - lastInput > 9e4) return; S.log[day()] = (S.log[day()] || 0) + 1; if (block) { block.sec++; clock(); } if (U) practised(piece.id); if (S.log[day()] % 5 === 0) save(); },
      destroy() { stop(); setKeys(36, 84); awake(false); dead = true; P = null; save(); }
    };
    lastInput = Date.now(); awake(true); chrome(); draw();
  };
  setInterval(() => P?.tick(), 1000);
  let rz; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (P && innerWidth !== rz.w) { if (KL._w !== innerWidth) { KL._w = innerWidth; P.redraw(); } } else if (preview && innerWidth !== KL._w) { KL._w = innerWidth; preview(); } }, 200); }).observe(document.body);
  KL._w = innerWidth;

  // ---------- Navigation ----------
  const VIEWS = U ? { heute: home, eigene: () => editor(), fortschritt: progress } : { heute: home, stuecke: library, eigene: () => editor(), fortschritt: progress };
  const route = () => { P?.destroy(); setPreview(null); resetKeys(); const v = location.hash.slice(1) in VIEWS ? location.hash.slice(1) : 'heute'; $$('#nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + v)); VIEWS[v](); main.scrollTop = 0; };
  addEventListener('hashchange', route);
  $('#nav').addEventListener('click', e => { if (e.target.hash === location.hash) route(); });
  addEventListener('beforeunload', save);
  // Abgleich nur, wenn eine Übersicht offen ist: nicht beim Üben, Einlesen oder Bearbeiten und nicht mit halb getippten Akkorden
  const overview = () => $('.today,.stats,#drop,[data-list]', main) && !/…$/.test($('#i-wait')?.textContent || '') && !$('#o-ch')?.value && !$('#o-t')?.value;
  KL.sync.attach({ id: who.id, S, busy: () => !!P || !!preview || !overview(), refresh: route });
  MI.onstate(); route(); MI.auto();
})();
