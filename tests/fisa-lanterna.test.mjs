// Alfabete 2.5.0 — fișă pentru profesori (exerciții + barem, deterministe după cod) și Morse prin lanternă (camera, cu simulare).
// Rulare: node tests/fisa-lanterna.test.mjs   (Playwright + Chromium; PW_ROOT / CHROMIUM_PATH opționale; rețeaua e blocată)
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const require = createRequire(process.env.PW_ROOT || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.resolve(HERE, '..', 'index.html')).href;
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
let pass = 0, fail = 0;
const check = (n, c, x) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (x !== undefined ? '  -> ' + JSON.stringify(x).slice(0, 300) : '')); } };
async function toMorse(page) {
  await page.evaluate(() => { location.hash = '#morse'; }); await page.waitForSelector('#panel-title');
  await page.click('.subtabs button[data-id="conv"]'); await page.waitForSelector('#m-torch');
  await page.fill('#m-text', 'SOS'); await page.fill('#m-wpm', '30'); await page.fill('#m-eff', '30');
}
async function open(mode, locale = 'ro-RO') {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, locale});
  const reqs = [], errs = [];
  await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
  await ctx.addInitScript(m => {
    window.__printed = 0; window.print = () => { window.__printed++; };
    window.__torch = []; window.__stopped = 0; window.__gum = 0;
    if (m) {
      const md = navigator.mediaDevices || {};
      Object.defineProperty(navigator, 'mediaDevices', {configurable: true, value: {getUserMedia: async () => {
        window.__gum++;
        if (m === 'denied') { const e = new Error('no'); e.name = 'NotAllowedError'; throw e; }
        const track = {getCapabilities: () => (m === 'torch' ? {torch: true} : {}), applyConstraints: async c => { window.__torch.push([Date.now(), !!c.advanced[0].torch]); }, stop: () => { window.__stopped++; }};
        return {getVideoTracks: () => [track], getTracks: () => [track]};
      }}});
    }
  }, mode || '');
  const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(URL_); await page.waitForSelector('#nav a');
  return {ctx, page, errs, reqs};
}
console.log('Alfabete — fișă pentru profesori');
{
  const {ctx, page, errs, reqs} = await open('');
  await page.waitForSelector('#teacher-box');
  await page.fill('#tch-seed', 'clasa-5A');
  await page.selectOption('#tch-n', '10');
  await page.click('#tch-print');
  const sheet = await page.$eval('#printSheet', e => e.innerHTML);
  check('fișa elevilor: 10 exerciții', (sheet.match(/<li>/g) || []).length === 10);
  check('fișa are rânduri de nume/dată/punctaj și codul setului', /Nume/.test(sheet) && /Punctaj/.test(sheet) && /clasa-5A/.test(sheet));
  check('fișa elevilor NU conține răspunsurile', !(await page.evaluate(() => ALF.TEACHER.exercises('clasa-5A', null, 10).some(t => t.kind === 'morse' && document.getElementById('printSheet').innerHTML.includes('<b class="mono">' + t.word + '</b>')))));
  check('window.print apelat', (await page.evaluate(() => window.__printed)) === 1);
  await page.click('#tch-key');
  const key = await page.$eval('#printSheet', e => e.innerHTML);
  const ex = await page.evaluate(() => ALF.TEACHER.exercises('clasa-5A', ALF.DAILY.TASKS, 10).map(t => [t.kind, t.word, t.show]));
  check('baremul: 10 răspunsuri, toate cuvintele din set', (key.match(/<li>/g) || []).length === 10 && ex.every(e => key.includes('<b class="mono">' + e[1] + '</b>')), ex.map(e => e[1]));
  const ex2 = await page.evaluate(() => ALF.TEACHER.exercises('clasa-5A', ALF.DAILY.TASKS, 10).map(t => [t.kind, t.word, t.show]));
  check('același cod dă aceleași exerciții (determinist)', JSON.stringify(ex) === JSON.stringify(ex2));
  const other = await page.evaluate(() => JSON.stringify(ALF.TEACHER.exercises('alt-cod', ALF.DAILY.TASKS, 10).map(t => t.word)));
  check('alt cod dă alt set', other !== JSON.stringify(ex.map(e => e[1])));
  const ok = await page.evaluate(() => {
    const out = [];
    ALF.TEACHER.exercises('verif', ['morse'], 8).forEach(t => out.push(ALF.MORSE.decode(t.show).out === t.word));
    ALF.TEACHER.exercises('verif', ['atbash', 'rot13', 'a1z26'], 9).forEach(t => out.push(typeof t.show === 'string' && t.word.length >= 3));
    return out;
  });
  check('exercițiile Morse se decodifică la răspunsul din barem', ok.every(Boolean), ok);
  // tipuri limitate + niciun tip
  await page.evaluate(() => document.querySelectorAll('#teacher-box [data-kind]').forEach(i => { i.checked = i.getAttribute('data-kind') === 'morse'; }));
  await page.click('#tch-print');
  const only = await page.$eval('#printSheet', e => e.innerHTML);
  check('doar Morse: toate exercițiile sunt Morse', (only.match(/Decodează Morse/g) || []).length === 10, (only.match(/<b>[^<]*<\/b>/g) || []).slice(0, 3));
  await page.evaluate(() => document.querySelectorAll('#teacher-box [data-kind]').forEach(i => { i.checked = false; }));
  await page.click('#tch-print');
  check('niciun tip ales: mesaj, fără tipărire nouă', /Alege cel puțin/.test(await page.$eval('#tch-msg', e => e.textContent)));
  check('fără erori și fără rețea', !errs.length && !reqs.length, {errs, reqs});
  await ctx.close();
}
console.log('Alfabete — Morse prin lanternă');
{
  const {ctx, page, errs} = await open('torch');
  await toMorse(page);
  await page.click('#m-torch');
  await page.waitForTimeout(300);
  check('lanterna: camera cerută o singură dată, doar la apăsare', (await page.evaluate(() => window.__gum)) === 1);
  const total = await page.evaluate(() => ALF.MPLAY.last && ALF.MPLAY.last.totalMs);
  check('înregistrare redare cu torch=true', await page.evaluate(() => !!(ALF.MPLAY.last && ALF.MPLAY.last.torch)), total);
  await page.waitForTimeout((total || 3000) + 600);
  const ev = await page.evaluate(() => window.__torch.slice());
  const ons = ev.filter(e => e[1]).length, offs = ev.filter(e => !e[1]).length;
  check('S O S = 9 aprinderi (3+3+3)', ons === 9, ev.map(e => e[1] ? 1 : 0).join(''));
  check('lanterna se stinge la sfârșit', ev.length && ev[ev.length - 1][1] === false && offs >= 9);
  check('camera eliberată la sfârșit (stop apelat)', (await page.evaluate(() => window.__stopped)) >= 1);
  const durs = ev.slice(0, 2); const dot = durs[1][0] - durs[0][0];
  check('primul punct durează ≈ o unitate (±40 ms)', Math.abs(dot - (await page.evaluate(() => ALF.MORSE.timings(ALF.morseSettings().wpm, ALF.morseSettings().eff).dot))) < 40, dot);
  check('fără erori JS', !errs.length, errs);
  await ctx.close();
}
{
  const {ctx, page, errs} = await open('denied');
  await toMorse(page);
  await page.click('#m-torch'); await page.waitForTimeout(300);
  check('acces refuzat: mesaj clar', /refuzat/.test(await page.$eval('#main', e => e.textContent)));
  check('acces refuzat: fără erori', !errs.length, errs);
  await ctx.close();
}
{
  const {ctx, page} = await open('notorch');
  await toMorse(page);
  await page.click('#m-torch'); await page.waitForTimeout(300);
  check('fără suport pentru lanternă: mesaj și camera eliberată', /nu permite controlul lanternei/.test(await page.$eval('#main', e => e.textContent)) && (await page.evaluate(() => window.__stopped)) >= 1);
  await ctx.close();
}
{
  for (const l of ['en-US', 'fr-FR', 'it-IT', 'es-ES', 'pt-PT', 'hu-HU', 'de-DE']) {
    const {ctx, page, errs} = await open('', l);
    const r = await page.evaluate(() => ALF.i18nReport());
    check(l + ': dicționar complet (8 limbi pe cheie, fără chei lipsă)', r.bad.length === 0 && !r.missing.length, r);
    const code = l.slice(0, 2);
    await page.evaluate(c => { const sel = document.getElementById('lang-sel'); sel.value = c; sel.dispatchEvent(new Event('change')); }, code);
    await page.waitForTimeout(150);
    const txt = await page.$eval('#main', e => e.textContent);
    check(l + ': fișa pentru profesori tradusă', !/Fișă pentru profesori|Codul setului/.test(txt) && /(Teacher sheet|Fiche pour|Scheda per|Ficha para|Feldatlap|Feladatlap|Arbeitsblatt)/.test(txt), txt.slice(0, 80));
    await ctx.close();
  }
}
await browser.close();
console.log(pass + ' ok, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
