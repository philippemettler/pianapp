// Profile auf dem Gerät: jede Person hat einen eigenen Speicherplatz, ohne Konto und Passwort.
(() => {
  // Das erste Profil behält den ursprünglichen Schlüssel, damit der bisherige Fortschritt bleibt
  // Beide Versionen liegen unter derselben Adresse und teilen den Speicher, deshalb eigene Schlüssel
  const U = !!window.UNTERRICHT, NS = U ? 'unterricht' : 'klavierstunde', FIRST = NS + '.v1', LIST = NS + '.profile', NOW = NS + '.aktiv', MAX = 30;
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const list = () => { const l = read(LIST); return Array.isArray(l) && l.length ? l : [{ id: '1', name: '' }]; };
  const setList = l => write(LIST, l) && (KL.profiles.onchange?.(), true);
  // Klavier und Klang gehören zum Gerät und gelten deshalb auch für ein neues Profil
  const start = set => set ? { set: { ...set, fingers: true, metro: true, help: 'auto', melody: true } } : {};
  const keyOf = id => id === '1' ? FIRST : `${FIRST}.${id}`;
  const nameOf = p => p.name || 'Profil 1';
  const chosen = () => { try { return sessionStorage.getItem(NOW); } catch { return null; } };
  // Bei nur einem Profil gibt es nichts zu wählen; sonst gilt die Wahl, bis die App geschlossen wird
  const current = () => { const l = list(); return l.length === 1 ? l[0] : l.find(p => p.id === chosen()) || null; };
  const use = id => { try { if (id) sessionStorage.setItem(NOW, id); else sessionStorage.removeItem(NOW); } catch { /* ohne Speicher gibt es nur ein Profil */ } location.reload(); };
  const check = (name, id) => !name ? 'Gib einen Namen ein.' : list().some(p => p.id !== id && nameOf(p).toLowerCase() === name.toLowerCase()) ? `„${name}“ gibt es schon.` : '';

  const add = name => {
    const err = check(name); if (err) return err;
    const id = Date.now().toString(36), l = list(), set = read(keyOf((current() || l[0]).id))?.set;
    if (!write(keyOf(id), start(set)) || !setList( [...l, { id, name }])) return 'Der Browser lässt kein Speichern zu, vielleicht ist es ein privates Fenster.';
    // Wer das Profil anlegt, übt im eigenen weiter
    if (l.length === 1) try { sessionStorage.setItem(NOW, l[0].id); } catch { /* siehe use */ }
    return '';
  };
  const rename = (id, name) => check(name, id) || (setList(list().map(p => p.id === id ? { ...p, name } : p)) ? '' : 'Der Name liess sich nicht speichern.');
  const remove = async id => {
    const l = list(), active = current()?.id === id; if (l.length < 2) return;
    if (!setList(l.filter(p => p.id !== id))) return;
    localStorage.removeItem(keyOf(id)); await KL.shots.drop(id);
    if (active) use(null);
  };

  // Wechsel zur anderen Version. Installiert gibt es keine Browserleiste, ohne diesen Link käme man nicht zurück
  const other = window.PWA ? `<a class="btn" data-other href="${U ? '../' : 'unterricht/'}">Zu ${U ? 'PianApp' : 'PianApp Unterricht'} wechseln</a>` : '';

  const button = () => { const b = $('#who'), p = current(); b.innerHTML = `<span>${esc(p?.name || (list().length > 1 && p ? nameOf(p) : 'Profile'))}</span>`; b.title = 'Profile verwalten'; };
  const manage = (msg = '') => {
    const d = $('#profiles'), l = list(), now = current()?.id;
    d.innerHTML = `<h2>Profile</h2><p class="soft" style="margin-top:6px">Jedes Profil hat ${U ? 'eigene Stücke und eigenen Fortschritt' : 'eigenen Fortschritt, eigene Lektionen und eigene Begleitungen'}. ${KL.sync.on() ? 'Die Profile sind auf allen Geräten gleich, die mit dem NAS verbunden sind.' : 'Alles bleibt auf diesem Gerät.'} Es gibt kein Passwort.</p>
      <div class="profs">${l.map(p => `<div><input data-name="${esc(p.id)}" value="${esc(p.name)}" placeholder="${p.name ? '' : 'Dein Name'}" maxlength="${MAX}" aria-label="Name von ${esc(nameOf(p))}">${p.id === now ? '<span class="soft">Aktiv</span>' : `<button data-use="${esc(p.id)}">Wechseln</button>`}${l.length > 1 ? `<button data-rm="${esc(p.id)}">Löschen</button>` : ''}</div>`).join('')}</div>
      <form id="p-new" class="row"><input id="p-name" placeholder="Name der neuen Person" maxlength="${MAX}" aria-label="Name der neuen Person" autocomplete="off"><button>Profil anlegen</button></form>
      <p class="err" id="p-msg" role="alert">${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="main" id="p-ok">Fertig</button></div>`;
    const all = (s, f) => d.querySelectorAll(s).forEach(f);
    all('[data-name]', i => i.onchange = () => { const e = rename(i.dataset.name, i.value.trim()); $('#p-msg').textContent = e; if (e) i.value = l.find(p => p.id === i.dataset.name).name; else { l.find(p => p.id === i.dataset.name).name = i.value.trim(); button(); } });
    all('[data-use]', b => b.onclick = () => use(b.dataset.use));
    all('[data-rm]', b => b.onclick = async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = KL.sync.on() ? 'Auf allen Geräten löschen?' : 'Samt Fortschritt löschen?'; return; } await remove(b.dataset.rm); button(); manage(); });
    $('#p-new').onsubmit = e => { e.preventDefault(); const i = $('#p-name'), err = add(i.value.trim()); if (err) { $('#p-msg').textContent = err; return; } button(); manage(); };
    $('#p-ok').onclick = () => d.close();
    d.onclose = () => { if (document.body.classList.contains('gate')) current() ? location.reload() : gate(); };
    if (!d.open) d.showModal();
  };
  const gate = () => {
    document.body.classList.add('gate');
    $('#main').innerHTML = `<div class="wrap today"><div class="top"><h1>Wer übt heute?</h1><div class="row">${other}${KL.sync.button()}<button id="g-edit">Profile verwalten</button></div></div><div class="people">${list().map(p => `<button class="person" data-who="${esc(p.id)}"><i aria-hidden="true">${esc([...nameOf(p)][0].toUpperCase())}</i><h2>${esc(nameOf(p))}</h2></button>`).join('')}</div></div>`;
    document.querySelectorAll('[data-who]').forEach(b => b.onclick = () => use(b.dataset.who));
    $('#g-edit').onclick = () => manage();
  };
  // Unterricht, erster Start: Die Namen gibt man auf dem Gerät ein, sie stehen nirgends im Programm
  const setup = () => {
    const l = list(); if (!U || l.length > 1 || l[0].name) return false;
    document.body.classList.add('gate'); const has = read(FIRST)?.own?.length;
    $('#main').innerHTML = `<div class="wrap today"><h1>Wer übt hier?</h1><p class="soft" style="margin:8px 0 0;max-width:52ch">Jede Person hat eigene Stücke und wählt sich beim Start selbst aus. Die Namen bleiben auf diesem Gerät.${KL.sync.ready ? ' Gleicht ihr schon ein anderes Gerät mit dem NAS ab? Dann verbinde dieses hier, statt Namen einzugeben.' : ''}${has ? ' Die Stücke, die schon da sind, gehören danach der ersten Person.' : ''}</p>
      <form id="g-new"><div class="form"><label>Erste Person<input id="g-a" maxlength="${MAX}" autocomplete="off"></label><label>Zweite Person (freiwillig)<input id="g-b" maxlength="${MAX}" autocomplete="off"></label></div><p class="err" id="g-msg" role="alert"></p><div class="row"><button class="main">Weiter</button>${KL.sync.button()}${other}</div></form></div>`;
    $('#g-new').onsubmit = e => {
      e.preventDefault(); const a = $('#g-a').value.trim(), b = $('#g-b').value.trim();
      const err = !a ? 'Gib mindestens den ersten Namen ein.' : a.toLowerCase() === b.toLowerCase() ? 'Nimm zwei verschiedene Namen.' : rename(l[0].id, a) || (b ? add(b) : ''); if (err) { $('#g-msg').textContent = err; return; } use(null);
    };
    return true;
  };
  $('#who').onclick = () => manage();
  KL.profiles = { start, setList, setup, list, current, keyOf, nameOf, use, gate, button, other };
})();
