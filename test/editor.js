// Editor für eingelesene Noten: Pausen löschen, Seite bleibt am Ort. PW=<playwright> CHROME=<Browser> node test/editor.js
const { chromium } = require(process.env.PW || 'playwright-core'), path = require('path'), A = require('assert');
const note = s => `<note>${s === 'r' ? '<rest/>' : `<pitch><step>${s}</step><octave>4</octave></pitch>`}<duration>1</duration><voice>1</voice><type>quarter</type></note>`;
const xml = bars => Buffer.from(`<score-partwise><part-list><score-part id="P1"><part-name>K</part-name></score-part></part-list><part id="P1">${bars.map((l, i) => `<measure number="${i + 1}">${i ? '' : '<attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${[...l].map(note).join('')}</measure>`).join('')}</part></score-partwise>`);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME }), errs = [];
  await Promise.all(['klavierstunde', 'unterricht'].flatMap(f => [[390, 780], [800, 360], [1366, 768]].map(async ([width, height]) => {
    const p = await (await b.newContext({ viewport: { width, height }, hasTouch: width < 900 })).newPage(), tag = `${f} ${width}`; p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.stack));
    await p.goto('file://' + path.resolve(__dirname, `../dist/${f}.html`)); if (f === 'unterricht') { await p.fill('#g-a', 'Anna'); await Promise.all([p.waitForEvent('load'), p.click('#g-new button')]); }
    const load = async bars => { await p.click('#nav a[href="#eigene"]'); await p.setInputFiles('#i-file', { name: 't.musicxml', mimeType: 'text/xml', buffer: xml(bars) }); await p.waitForSelector('#i-score svg'); await p.waitForTimeout(200); };
    const act = async t => { await p.click(`#i-fix button:text-is("${t}")`); await p.waitForTimeout(150); };
    // Das Notenbild als Text: Kopf oder Pause von links nach rechts, abgelesen über die gespeicherte Datei
    const song = async () => { const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#i-mid')]), B = require('fs').readFileSync(await dl.path()); let i = B.lastIndexOf('MTrk') + 8, t = 0; const o = [], on = {}, v = () => { let n = 0, c; do { c = B[i++]; n = n << 7 | c & 127; } while (c & 128); return n; }; for (;;) { t += v(); const s = B[i++]; if (s === 255) { const k = B[i++], l = v(); i += l; if (k === 47) return o.join(' '); } else { const m = B[i++]; i++; if ((s & 240) === 144) on[m] = t; else o.push([m, on[m] / 480, (t - on[m]) / 480].join(':')); } } };
    const rest = async bar => { const no = p.locator('#i-score .barno').nth(bar); await no.evaluate(e => e.scrollIntoView({ block: 'center' })); const q = await no.boundingBox(); for (let x = q.x + 20; x < Math.min(width - 20, q.x + 470); x += 7) { const y = (await no.boundingBox()).y + q.height + 70; await p.mouse.click(x, y); if (/^Pause/.test(await p.evaluate(() => document.querySelector('#i-tone')?.textContent || ''))) return; } A.fail(tag + ': Pause nicht gefunden'); };
    await load(['GrAB', 'GABr', 'CDEF']); const all = await song(), end = ' 67:4:1 69:5:1 71:6:1 60:8:1 62:9:1 64:10:1 65:11:1'; A.equal(all, '67:0:1 69:2:1 71:3:1' + end);
    await rest(0); await act('Pause löschen'); A.equal(await song(), '67:0:1 69:1:1 71:2:1' + end); await act('Rückgängig'); A.equal(await song(), all);
    await rest(0); await act('Ton davor verlängern'); A.equal(await song(), '67:0:2 69:2:1 71:3:1' + end); await act('Rückgängig');
    await rest(1); await act('Pause löschen'); A.equal(await song(), all.replace('71:6:1', '71:6:2'));
    // Taktart: andere Einteilung, Töne und Titel bleiben, rückgängig geht
    const jetzt = await song(); await p.fill('#i-t', 'Lied'); await p.selectOption('#i-meter', '2/4'); await p.waitForTimeout(250); A.equal(await p.locator('#i-to option').count(), 6); A.equal(await p.inputValue('#i-t'), 'Lied'); A.equal(await p.inputValue('#i-meter'), '2/4'); A.equal(await song(), jetzt);
    if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], `taktart-${f}-${width}.png`) }); await act('Rückgängig'); await p.waitForTimeout(150); A.equal(await p.inputValue('#i-meter'), '4/4'); A.equal(await song(), jetzt); A.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    // Lange Noten, Ton weit unten: er bleibt nach jeder Änderung an derselben Stelle des Bildschirms
    await load(Array(40).fill('GABA')); const h = p.locator('#i-score .vf-notehead').nth(90); await h.evaluate(e => e.scrollIntoView({ block: 'center' })); const q = await h.boundingBox(); await p.mouse.click(q.x + q.width / 2, q.y + q.height / 2);
    const top = () => p.evaluate(() => document.querySelector('.ring').getBoundingClientRect().top), was = await top(), step = async (t, go) => { await go(); await p.waitForTimeout(200); const d = Math.abs(await top() - was); A.ok(d < 8, `${tag} ${t}: Ton um ${d} verschoben`); };
    await step('Höher', () => act('Höher')); await step('Tiefer', () => act('Tiefer')); await step('Achtel', () => p.selectOption('#i-value', '0.5')); await step('Speichern', () => act('Speichern'));
    const y = () => p.evaluate(() => document.querySelector('main').scrollTop); await act('Löschen'); A.ok(await y() > 300, tag + ': nach dem Löschen oben'); await act('Rückgängig'); A.ok(await y() > 300, tag + ': nach Rückgängig oben');
    console.log(tag, 'in Ordnung');
  })));
  A.deepEqual(errs, []); await b.close(); console.log('Editor in Ordnung');
})().catch(e => { console.error(e); process.exit(1); });
