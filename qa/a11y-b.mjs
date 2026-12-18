// Accessibility audit: node qa/a11y.mjs [url]
// axe at 375/1440, keyboard pass, reduced motion, computed contrast, focus, targets, structure.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';

const url = process.argv[2] || 'http://localhost:4173/Devanshee_Dave/';
const exe = 'C:/Users/hetan/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const browser = await chromium.launch({ executablePath: exe });
const out = {};
const log = (k, v) => { out[k] = v; console.log(`\n=== ${k} ===\n` + JSON.stringify(v, null, 1)); };

async function open(w, opts = {}) {
  const h = w < 768 ? 812 : 900;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1024, reducedMotion: opts.reduced ? 'reduce' : 'no-preference', permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => (m.type() === 'error' || /Refused/.test(m.text())) && errs.push(m.text()));
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.addInitScript(() => sessionStorage.setItem('dd-intro', '1'));
  await page.goto(url + (opts.hash || ''), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  return { ctx, page, errs };
}
async function scrollThrough(page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = await page.evaluate(() => innerHeight);
  for (let y = 0; y < total; y += Math.round(vh * 0.5)) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(150); }
  await page.waitForTimeout(1200);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
}

// ---------- 4. computed contrast (all text) + 5. targets/structure ----------
for (const w of [375, 1440]) {
  const { ctx, page } = await open(w);
  await scrollThrough(page);
  const res = await page.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true }); const parse = (c) => { if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') return [0,0,0,0]; cx.clearRect(0,0,1,1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0,0,1,1); const d = cx.getImageData(0,0,1,1).data; return [d[0], d[1], d[2], d[3] / 255]; }; const parseOld = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) { const n = c.match(/color\(srgb ([^)]+)\)/); if (n) { const p = n[1].replace('/', ' ').split(/\s+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] ?? 1]; } return null; } const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const blend = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
    const bgOf = (el) => { const stack = []; let e = el; while (e) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c[3] > 0) { stack.push(c); if (c[3] >= 1) break; } e = e.parentElement; } let b = [245, 241, 232, 1]; for (let i = stack.length - 1; i >= 0; i--) b = blend(stack[i], b); return b; };
    const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    const fails = new Map(); const pairs = new Map();
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('[aria-hidden=true]') && !el.closest('.entry')) continue;
      if (el.closest('dialog:not([open]), .sr-only, .intro, .cursor, .preview')) continue;
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;
      const bg = bgOf(el); const fg0 = parse(cs.color); const fg = blend([fg0[0], fg0[1], fg0[2], fg0[3] * op], bg);
      const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const px = parseFloat(cs.fontSize); const wt = +cs.fontWeight; const large = px >= 24 || (px >= 18.66 && wt >= 700);
      const need = large ? 3 : 4.5;
      const sel = `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''}`;
      const key = `${hex(fg)} on ${hex(bg)}`;
      const p = pairs.get(key) || { ratio: +ratio.toFixed(2), sizes: new Set(), ex: sel }; p.sizes.add(Math.round(px)); pairs.set(key, p);
      if (ratio < need) { const fk = `${sel} | ${key}`; if (!fails.has(fk)) fails.set(fk, { ratio: +ratio.toFixed(2), px, wt, need, text: el.textContent.trim().slice(0, 40) }); }
    }
    // targets
    const small = [];
    for (const el of document.querySelectorAll('a[href], button, [tabindex="0"], input, select, textarea, summary')) {
      if (el.closest('dialog:not([open])')) continue;
      const r = el.getBoundingClientRect(); if (!r.width) continue;
      if (r.width < 44 || r.height < 44) small.push(`${el.tagName.toLowerCase()}.${(el.className || '').split(' ')[0]} "${(el.getAttribute('aria-label') || el.textContent).trim().slice(0, 25)}" ${Math.round(r.width)}x${Math.round(r.height)}${r.width < 24 || r.height < 24 ? ' <24!' : ''}`);
    }
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => !h.closest('dialog:not([open])')).map((h) => `${h.tagName} ${h.textContent.trim().slice(0, 45)}`);
    const landmarks = [...document.querySelectorAll('header, nav, main, footer, aside, section[aria-labelledby], [role=region], [role=banner], [role=contentinfo]')].map((e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.getAttribute('aria-label') ? '[' + e.getAttribute('aria-label') + ']' : ''}${e.closest('main') && e.tagName === 'FOOTER' ? '(in main)' : ''}`);
    const imgs = [...document.querySelectorAll('img, svg:not([aria-hidden=true]), [role=img]')].map((i) => `${i.tagName} alt=${i.getAttribute('alt') ?? i.getAttribute('aria-label') ?? 'MISSING'} hidden-ancestor=${!!i.closest('[aria-hidden=true]')}`).filter((s) => !s.endsWith('hidden-ancestor=true'));
    const links = [...document.querySelectorAll('a[href]')].map((a) => (a.getAttribute('aria-label') || a.innerText).trim().replace(/\s+/g, ' ')).filter((t, i, arr) => t.length < 4 || /^(here|more|read more|click)/i.test(t));
    const newTab = [...document.querySelectorAll('a[target=_blank]')].filter((a) => !/new tab/i.test(a.textContent + (a.getAttribute('aria-label') || ''))).map((a) => a.textContent.trim().slice(0, 30));
    return { fails: [...fails].map(([k, v]) => ({ k, ...v })), pairs: [...pairs].map(([k, v]) => `${k} ${v.ratio}:1 sizes=${[...v.sizes].join('/')} e.g. ${v.ex}`), small, headings, landmarks, imgs, weakLinks: links, newTabNoWarn: newTab, lang: document.documentElement.lang, title: document.title };
  });
  log(`contrast-structure-${w}`, res);
  // focus indicator on sage / olive / paper: outline colour vs background
  const foc = await page.evaluate(() => {
    const items = [...document.querySelectorAll('#off-beat a, #contact a, #contact button, footer a, .chip, .coverline, .entry, .print-card, .topic-row, .footnote-ref, .btn')];
    const seen = new Set(); const outp = [];
    for (const el of items) {
      const key = el.closest('section,footer')?.id + ':' + el.className.split(' ')[0]; if (seen.has(key)) continue; seen.add(key);
      el.focus(); const cs = getComputedStyle(el);
      let e = el, bg = 'transparent'; while (e) { const c = getComputedStyle(e).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') { bg = c; break; } e = e.parentElement; }
      outp.push(`${key}: outline ${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor} offset ${cs.outlineOffset} on ${bg} (focus-visible=${el.matches(':focus-visible')})`);
    }
    return outp;
  });
  log(`focus-styles-${w}`, foc);
  await ctx.close();
}


// ---------- tab order from a fresh load + masthead hide ----------
{
  const { ctx, page } = await open(1440);
  const stops = [];
  for (let i = 0; i < 90; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(80);
    const s = await page.evaluate(() => {
      const a = document.activeElement; if (!a || a === document.body) return null;
      const cs = getComputedStyle(a); const r = a.getBoundingClientRect();
      const mh = document.querySelector('.masthead'); const head = mh.getBoundingClientRect();
      const coveredByHead = !a.closest('.masthead') && r.top < head.bottom - 2 && head.bottom > 0;
      return `${a.tagName.toLowerCase()}.${(a.className?.baseVal ?? a.className).split(' ')[0]} "${(a.getAttribute('aria-label') || a.textContent).trim().slice(0, 24)}" outline=${cs.outlineStyle === 'none' ? 'NONE' : cs.outlineColor} inView=${r.bottom > 0 && r.top < innerHeight} covered=${coveredByHead} mhHidden=${mh.dataset.hidden}`;
    });
    if (!s || stops.includes(s)) break;
    stops.push(s);
  }
  log('tab-order-fresh', stops);
  // scroll down with wheel so the masthead hides, then Shift+Tab into it from the first main link
  await page.evaluate(() => scrollTo(0, 0));
  await page.mouse.move(700, 400);
  for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 300); await page.waitForTimeout(80); }
  await page.waitForTimeout(600);
  const before = await page.evaluate(() => document.querySelector('.masthead').dataset.hidden);
  await page.locator('.masthead .menu-btn').focus();
  await page.waitForTimeout(600);
  const after = await page.evaluate(() => ({ hidden: document.querySelector('.masthead').dataset.hidden, btnBottom: Math.round(document.querySelector('.masthead .menu-btn').getBoundingClientRect().bottom) }));
  log('masthead-hidden-focus', { before, after });
  await ctx.close();
}

await browser.close();
writeFileSync('qa/a11y-report-b.json', JSON.stringify(out, null, 1));
