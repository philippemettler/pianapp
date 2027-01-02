// Abgleich von Profilen, Stücken und Fotos über einen kleinen Dienst auf dem eigenen NAS (nas/dienst.js), nur in der Webversion.
// Alles wird hier verschlüsselt: Aus dem Familien-Code entstehen der Ablageort und der Schlüssel, das NAS kennt den Code nicht.
// Beide Apps teilen sich die Adresse und damit die Verbindung; ihre Daten liegen getrennt. Zusammengeführt wird in src/merge.js.
(() => {
  const NS = window.UNTERRICHT ? 'unterricht' : 'klavierstunde', LINK = 'pianapp.abgleich', BASE = NS + '.abgleich', PORT = 8787, ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const ready = !!(window.PWA && window.isSecureContext && window.CompressionStream && crypto.subtle), P = KL.profiles;
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { fail('Der Speicher dieses Geräts ist voll. Lösche ein Stück und versuche es noch einmal.'); } };
  const fail = (m, x) => { throw Object.assign(new Error(m), { user: true, ...x }); };
  const rnd = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => ABC[x % 32]).join(''), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const newId = () => rnd(12).toLowerCase(), enc = new TextEncoder();
  const link = () => ready ? load(LINK) : null;

  // ---------- Adresse und Code ----------
  const tidy = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const codeOf = s => { const c = tidy(s); return c.length === 20 && [...c].every(x => ABC.includes(x)) ? c : fail('Der Familien-Code hat 20 Zeichen. Prüfe, ob du ihn vollständig eingegeben hast.'); };
  // http nur im Heimnetz: Chrome erlaubt es einer https-Seite bei privaten IP-Adressen und .local-Namen
  const addrOf = s => {
    let u; s = String(s).trim(); try { u = new URL(/^https?:\/\//i.test(s) ? s : 'http://' + s); } catch { fail('Diese Adresse verstehe ich nicht. Sie sieht zum Beispiel so aus: 192.168.1.20'); }
    if (u.protocol === 'http:' && !/^(192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|[\w-]+\.local)$/.test(u.hostname)) fail('Gib die Adresse des NAS im Heimnetz ein, zum Beispiel 192.168.1.20.');
    return u.protocol + '//' + (u.port || u.protocol === 'https:' ? u.host : u.hostname + ':' + PORT);
  };
  const short = a => a.replace(/^http:\/\//, '').replace(':' + PORT, '');

  // ---------- Verschlüsselung ----------
  let keys = null;
  const derive = async code => {
    if (keys?.code === code) return keys;
    const k = await crypto.subtle.importKey('raw', enc.encode(code), 'HKDF', false, ['deriveBits', 'deriveKey']), how = info => ({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('pianapp'), info: enc.encode(info) });
    return keys = { code, room: hex(await crypto.subtle.deriveBits(how('ablage'), k, 128)), key: await crypto.subtle.deriveKey(how('inhalt'), k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
  };
  const lock = async (k, name, data) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return new Blob([iv, await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(name) }, k.key, data)]); };
  const unlock = async (k, name, data) => { try { return await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12), additionalData: enc.encode(name) }, k.key, data.slice(12)); } catch { fail('Die Daten auf dem NAS lassen sich nicht lesen.'); } };
  const pipe = (data, s) => new Response(new Blob([data]).stream().pipeThrough(s)).arrayBuffer();

  // ---------- Verbindung ----------
  const allowed = async () => { try { return (await navigator.permissions.query({ name: 'local-network' })).state; } catch { return null; } };
  const call = async (l, k, name, opt = {}, slow) => {
    let r; try { r = await fetch(`${l.addr}/v1/${k.room}${name ? '/' + name : ''}`, { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(slow ? 9e4 : opt.body || name.length > 20 ? 3e4 : 8e3), ...opt }); }
    catch { fail(await allowed() === 'denied' ? 'Der Browser darf nicht auf das Heimnetz zugreifen. Erlaube „Lokales Netzwerk“ in den Website-Einstellungen von Chrome und versuche es noch einmal.' : 'Das NAS antwortet nicht. Ist dieses Gerät im WLAN zu Hause, läuft das NAS und stimmt die Adresse? Nötig ist Chrome oder Edge ab Version 142.', { away: true }); }
    if (r.status === 507) fail('Die Ablage auf dem NAS ist voll.'); if (r.ok || r.status === 404 || r.status === 412) return r; fail(`Das NAS meldet einen Fehler (${r.status}).`);
  };

  // ---------- Abgleichen ----------
  let app = null, running = null, last = { at: 0 }, dirty = true;
  const stateOf = id => app?.id === id ? app.S : load(P.keyOf(id)) || {};
  const pick = S => JSON.stringify({ own: S.own || [], prog: S.prog || {}, goal: S.goal || {}, log: S.log || {}, minutes: S.minutes ?? 30, readN: S.readN || 0 });
  const now = () => JSON.stringify(P.list().map(p => [p.id, p.name, pick(stateOf(p.id))]));
  const sha = async b => hex(await crypto.subtle.digest('SHA-256', await b.arrayBuffer()));

  const once = async (l, slow) => {
    const k = await derive(l.code), before = now(), base = load(BASE), blobs = new Map(), had = new Map(), locals = [];
    for (const [id, name, s] of JSON.parse(before)) {
      const S = JSON.parse(s), sid = Object.keys(base?.ids || {}).find(x => base.ids[x] === id), own = [];
      for (const o of S.own) {
        let pages = []; if (o.photos) { for (const b of await KL.shots.get(`${id}/${o.id}`)) { const h = await sha(b); blobs.set(h, b); pages.push(h); } had.set(`${id}/${o.id}`, pages.join()); if (!pages.length) pages = base?.pages?.[sid]?.[o.id] || []; /* Foto hier verloren: nicht überall löschen, sondern neu holen */ }
        own.push({ o, pages });
      }
      locals.push({ id, name, ...S, own });
    }
    const r = await call(l, k, NS, {}, slow), etag = r.headers.get('ETag'), doc = r.status === 404 ? null : JSON.parse(new TextDecoder().decode(await pipe(await unlock(k, NS, await r.arrayBuffer()), new DecompressionStream('gzip'))));
    if (doc && doc.v !== 1) fail('Auf einem anderen Gerät läuft eine neuere Version. Lade diese Seite neu.');
    const m = KL.merge.all(locals, doc, base, l.dev, newId), all = d => new Set((d?.profiles || []).flatMap(p => p.own.flatMap(e => e.pages))), there = all(doc), want = all(m.doc), file = h => `${NS}-${h}`;
    for (const h of want) {
      if (!there.has(h) && blobs.has(h)) await call(l, k, file(h), { method: 'PUT', body: await lock(k, file(h), await blobs.get(h).arrayBuffer()) });
      else if (!blobs.has(h)) { const q = await call(l, k, file(h)); if (q.ok) blobs.set(h, new Blob([await unlock(k, file(h), await q.arrayBuffer())], { type: 'image/jpeg' })); }
    }
    if (!m.same) {
      const data = await pipe(enc.encode(JSON.stringify(m.doc)), new CompressionStream('gzip')), w = await call(l, k, NS, { method: 'PUT', body: await lock(k, NS, data), headers: doc ? { 'If-Match': etag } : { 'If-None-Match': '*' } });
      if (!w.ok) return false; // ein anderes Gerät war schneller
    }
    for (const p of m.keep) for (const e of p.own) { const key = `${p.id}/${e.o.id}`, got = e.pages.map(h => blobs.get(h)); if (e.pages.length && got.every(Boolean) && had.get(key) !== e.pages.join() && !await KL.shots.put(key, got)) fail('Der Speicher dieses Geräts ist voll. Lösche ein Stück und versuche es noch einmal.'); }
    // Inzwischen etwas geändert oder begonnen: Hier nichts überschreiben, der nächste Lauf übernimmt es
    if (now() !== before || app?.busy() || link()?.code !== l.code) return false;
    const device = stateOf(P.list()[0].id).set; let changed = false; const gone = [];
    for (const { id, fresh, name, own, ...x } of m.keep) {
      const S = fresh ? P.start(device) : stateOf(id), was = pick(S), old = S.own || []; Object.assign(S, x, { own: own.map(e => e.o) });
      gone.push(...old.filter(o => o.photos && !S.own.some(n => n.id === o.id && n.photos)).map(o => `${id}/${o.id}`));
      if (fresh || pick(S) !== was) { changed = true; keep(P.keyOf(id), S); }
    }
    const list = m.keep.map(p => ({ id: p.id, name: p.name })); if (JSON.stringify(list) !== JSON.stringify(P.list())) { changed = true; P.setList(list); }
    keep(BASE, { ...m.base, pages: Object.fromEntries(m.doc.profiles.map(p => [p.sid, Object.fromEntries(p.own.filter(e => e.pages.length).map(e => [e.o.id, e.pages]))])) });
    for (const key of gone) await KL.shots.del(key); for (const id of m.drop) { localStorage.removeItem(P.keyOf(id)); await KL.shots.drop(id); }
    for (const h of there) if (!want.has(h)) await call(l, k, file(h), { method: 'DELETE' });
    return { changed, lost: app && m.drop.includes(app.id) };
  };
  const run = slow => running ??= (async () => {
    const l = link(); if (!l) return null; dirty = false; let r = false;
    try { for (let i = 0; i < 4 && !r; i++) { if (app?.busy()) fail('Beende zuerst die Übung oder das Bearbeiten, dann lässt sich abgleichen.'); r = await once(l, slow); } if (!r) fail('Es hat gerade jemand etwas geändert. Versuche es gleich noch einmal.'); last = { at: Date.now(), ok: Date.now() }; }
    catch (e) { dirty = true; last = { ...last, at: Date.now(), err: e.user ? e.message : 'Der Abgleich ist fehlgeschlagen.' }; if (!e.user) console.error(e); throw Object.assign(new Error(last.err), { away: e.away }); }
    return r;
  })().finally(() => { running = null; });
  // Andere Personen zur Wahl: neu laden, aber ein offenes Fenster zuerst fertig lesen lassen
  let stale = false;
  const show = r => { if (!r?.changed) return; if (!app || r.lost) { stale = true; if (!$('#abgleich').open) location.reload(); } else { P.button(); app.refresh(); } };

  // Von selbst: beim Öffnen, kurz nach einer Änderung und sonst alle fünf Minuten, aber nie mitten in der Arbeit
  const quiet = () => !document.hidden && !app?.busy() && !$('dialog[open]') && ![...document.querySelectorAll('#g-new input')].some(i => i.value);
  const tick = async () => { if (running || !link() || !quiet() || Date.now() - last.at < (dirty && !last.err ? 4e3 : 3e5)) return; const a = await allowed(); if (a && a !== 'granted') return; run().then(show, () => {}); };
  const touch = () => { dirty = true; };

  // ---------- Fenster ----------
  const time = t => new Date(t).toLocaleString('de-CH', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const url = l => `${location.origin}${location.pathname}#nas=${encodeURIComponent(l.addr)}&code=${l.code}`, groups = c => c.match(/.{4}/g).join(' ');
  const dialog = (msg = '', good) => {
    const d = $('#abgleich'), l = link(); d.onclose = () => { if (stale) location.reload(); };
    const qr = l && (() => { const q = qrcode(0, 'M'); q.addData(url(l)); q.make(); return q.createSvgTag({ cellSize: 4, margin: 16, scalable: true, alt: 'QR-Code zum Verbinden', title: '' }); })();
    d.innerHTML = l ? `<h2>Abgleich mit dem NAS</h2><p class="soft" style="margin-top:6px">Verbunden mit ${esc(short(l.addr))}. Profile und Stücke gleichen sich von selbst ab, wenn dieses Gerät zu Hause im WLAN ist.</p>
      <h3>Weiteres Gerät verbinden</h3><p class="soft">Scanne den Code dort mit der Kamera und öffne den Link in Chrome. Am Laptop wählst du „Mit NAS verbinden“ und gibst Adresse und Code ein.</p><div class="qr">${qr}</div>
      <p class="code"><span class="soft">Adresse</span> <b>${esc(short(l.addr))}</b><br><span class="soft">Familien-Code</span> <b id="a-code">${groups(l.code)}</b></p><p class="soft" style="font-size:14px">Wer diesen Code hat und in deinem WLAN ist, kann alle Stücke sehen und ändern. Schreibe ihn auf: Ohne ihn sind die Daten auf dem NAS nicht lesbar.</p>
      <p id="a-msg" role="status" class="${good === false ? 'err' : 'soft'}">${esc(msg || (last.err ? last.err : last.ok ? `Zuletzt abgeglichen: ${time(last.ok)}` : ''))}</p><div class="row"><button id="a-go">Jetzt abgleichen</button><button id="a-off">Trennen</button><button class="main" id="a-ok">Fertig</button></div>`
      : `<h2>Mit NAS verbinden</h2><p class="soft" style="margin-top:6px">Danach sind Profile und Stücke auf allen verbundenen Geräten gleich. Auf dem NAS muss der PianApp-Dienst laufen.</p><form id="a-new"><div class="form"><label>Adresse des NAS<input id="a-addr" placeholder="192.168.1.20" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label>Familien-Code<input id="a-in" autocomplete="off" autocapitalize="characters" spellcheck="false"><span class="soft">Beim ersten Gerät leer lassen, die App erzeugt dann einen.</span></label></div>
      <p class="soft" style="font-size:14px">Fragt Chrome nach dem Zugriff auf Geräte im lokalen Netzwerk, tippe auf „Zulassen“.</p><p id="a-msg" role="status" class="err">${esc(msg)}</p><div class="row"><button class="main" id="a-go">Verbinden</button><button type="button" id="a-ok">Abbrechen</button></div></form>`;
    $('#a-ok').onclick = () => d.close();
    if (l) {
      $('#a-go').onclick = async () => { const b = $('#a-go'); b.disabled = true; $('#a-msg').className = 'soft'; $('#a-msg').textContent = 'Wird abgeglichen …'; try { const r = await run(true); show(r); dialog(); } catch (e) { dialog(e.message, false); } };
      $('#a-off').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Wirklich trennen?'; $('#a-msg').textContent = 'Die Stücke bleiben auf diesem Gerät und auf dem NAS. Notiere den Code, wenn du später wieder verbinden willst.'; return; } localStorage.removeItem(LINK); dialog(); };
    } else $('#a-new').onsubmit = async e => { e.preventDefault(); try { await join($('#a-addr').value, $('#a-in').value); } catch (x) { if ($('#a-msg')) $('#a-msg').textContent = x.message; } };
    if (!d.open) d.showModal();
  };
  // Verbinden: mit Code nur, wenn es die Ablage schon gibt, sonst bliebe ein Tippfehler unbemerkt
  const join = async (addr, code) => {
    const fresh = !tidy(code), l = { addr: addrOf(addr), code: fresh ? rnd(20) : codeOf(code), dev: newId() }, b = $('#a-go'), m = $('#a-msg'); b.disabled = true; m.className = 'soft'; m.textContent = 'Verbindung zum NAS …';
    try { const r = await call(l, await derive(l.code), '', {}, true); if (!fresh && r.status === 404) fail('Zu diesem Familien-Code gibt es auf dem NAS nichts. Prüfe den Code.'); keep(LINK, l); last = { at: 0 }; }
    finally { b.disabled = false; m.className = 'err'; m.textContent = ''; }
    try { show(await run(true)); if (!app) stale = true; dialog(fresh ? 'Verbunden und abgeglichen. Jetzt kannst du die anderen Geräte verbinden.' : 'Verbunden und abgeglichen.'); } catch (e) { dialog(e.message, false); }
  };
  // Link aus dem QR-Code: erst fragen, damit kein fremder Link unbemerkt etwas verbindet
  const invite = () => {
    const h = new URLSearchParams(location.hash.slice(1)); if (!ready || !h.has('nas') || !h.has('code')) return; history.replaceState(null, '', location.pathname);
    let addr, code; try { addr = addrOf(h.get('nas')); code = codeOf(h.get('code')); } catch { return; }
    const l = link(), d = $('#abgleich'); if (l?.addr === addr && l.code === code) return dialog('Dieses Gerät ist schon verbunden.');
    d.innerHTML = `<h2>Dieses Gerät verbinden?</h2><p class="soft" style="margin-top:6px">Profile und Stücke auf diesem Gerät werden mit dem NAS ${esc(short(addr))} abgeglichen.${l ? ' Die bisherige Verbindung wird ersetzt.' : ''} Bestätige nur, wenn du den Code selbst gescannt hast.</p><p class="soft" style="font-size:14px;margin-top:12px">Fragt Chrome nach dem Zugriff auf Geräte im lokalen Netzwerk, tippe auf „Zulassen“.</p><p id="a-msg" role="status" class="err"></p><div class="row"><button class="main" id="a-go">Verbinden</button><button id="a-ok">Abbrechen</button></div>`;
    $('#a-ok').onclick = () => d.close(); $('#a-go').onclick = () => join(addr, code).catch(e => { if ($('#a-msg')) $('#a-msg').textContent = e.message; }); d.onclose = null; if (!d.open) d.showModal();
  };
  if (ready) { setInterval(tick, 2000); addEventListener('hashchange', invite); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last.at > 3e4) last = { ...last, at: 0 }; }); setTimeout(invite); }
  P.onchange = touch;
  document.addEventListener('click', e => { if (e.target.closest('[data-nas]')) dialog(); });
  KL.sync = { ready, on: () => !!link(), touch, attach: a => { app = a; }, button: () => ready ? `<button type="button" data-nas>${link() ? 'Abgleich mit dem NAS' : 'Mit NAS verbinden'}</button>` : '' };
})();
