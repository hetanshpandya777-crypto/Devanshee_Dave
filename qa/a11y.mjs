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

// ---------- 1. axe ----------
for (const w of [375, 1440]) {
  const { ctx, page, errs } = await open(w);
  const before = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  await scrollThrough(page);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  const fmt = (res) => res.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, n: v.nodes.length, nodes: v.nodes.slice(0, 6).map((n) => ({ t: n.target.join(' '), s: n.failureSummary?.split('\n').slice(1, 3).join(' | ') })) }));
  log(`axe-${w}-before-scroll`, fmt(before));
  log(`axe-${w}-after-scroll`, fmt(r));
  log(`axe-${w}-incomplete`, r.incomplete.map((v) => ({ id: v.id, n: v.nodes.length, nodes: v.nodes.slice(0, 4).map((n) => n.target.join(' ')) })));
  log(`console-${w}`, errs);
  await ctx.close();
}

// ---------- 2. keyboard pass at 1440 ----------
{
  const { ctx, page } = await open(1440);
  const k = {};
  const active = () => page.evaluate(() => {
    const a = document.activeElement;
    if (!a || a === document.body) return 'BODY';
    const cs = getComputedStyle(a);
    const r = a.getBoundingClientRect();
    return { tag: a.tagName, id: a.id, cls: a.className?.baseVal ?? a.className, text: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 50), outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`, inView: r.bottom > 0 && r.top < innerHeight, top: Math.round(r.top) };
  });
  await page.keyboard.press('Tab');
  k.firstTab = await active();
  k.skipVisible = await page.evaluate(() => { const r = document.querySelector('.skip-link').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  k.afterSkip = await active();
  await page.keyboard.press('Tab');
  k.tabAfterSkip = await active();

  // Contents dialog
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator('.masthead .menu-btn').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  k.tocOpen = await page.evaluate(() => ({ open: document.getElementById('contents').open, modal: document.getElementById('contents').matches(':modal'), focusInside: document.getElementById('contents').contains(document.activeElement), expanded: document.querySelector('.masthead .menu-btn').getAttribute('aria-expanded') }));
  k.tocFirstFocus = await active();
  const trail = [];
  for (let i = 0; i < 14; i++) { await page.keyboard.press('Tab'); trail.push(await page.evaluate(() => (document.getElementById('contents').contains(document.activeElement) ? 'in:' : 'OUT:') + (document.activeElement?.textContent || document.activeElement?.tagName).trim().slice(0, 20))); }
  k.tocTabTrail = trail;
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  k.tocAfterEsc = { open: await page.evaluate(() => document.getElementById('contents').open), focus: await active() };
  // choose an item
  await page.keyboard.press('Enter');
  await page.waitForTimeout(600);
  await page.locator('#contents a[href="#journey"]').focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1500);
  k.tocChoose = { open: await page.evaluate(() => document.getElementById('contents').open), focus: await active(), hash: await page.evaluate(() => location.hash) };
  // Shift+Tab back to masthead while scrolled down: is the Contents button visible?
  await page.evaluate(() => scrollTo(0, 3000));
  await page.waitForTimeout(200);
  await page.evaluate(() => scrollTo(0, 3400));
  await page.waitForTimeout(600);
  await page.locator('.masthead .menu-btn').focus();
  await page.waitForTimeout(500);
  k.mastheadFocusWhileHidden = await page.evaluate(() => { const h = document.querySelector('.masthead'); const r = document.querySelector('.masthead .menu-btn').getBoundingClientRect(); return { dataHidden: h.dataset.hidden, btnBottom: Math.round(r.bottom), visible: r.bottom > 0 }; });

  // Reader: work row
  await page.evaluate(() => scrollTo(0, 0));
  const row = page.locator('.entry').first();
  await row.scrollIntoViewIfNeeded();
  await row.focus();
  const rowLabel = await row.getAttribute('aria-label');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(900);
  k.readerOpen = await page.evaluate(() => { const d = document.querySelector('dialog.reader'); return { open: d.open, modal: d.matches(':modal'), hash: location.hash, focusInside: d.contains(document.activeElement), focus: (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent).trim().slice(0, 40), labelledby: document.getElementById(d.getAttribute('aria-labelledby'))?.textContent.slice(0, 40) }; });
  const rtrail = [];
  for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); rtrail.push(await page.evaluate(() => (document.querySelector('dialog.reader').contains(document.activeElement) ? 'in:' : 'OUT:') + (document.activeElement?.textContent || document.activeElement?.tagName).trim().slice(0, 25))); }
  k.readerTabTrail = rtrail;
  await page.keyboard.press('Escape');
  await page.waitForTimeout(900);
  k.readerAfterEsc = await page.evaluate((lbl) => ({ open: document.querySelector('dialog.reader').open, hash: location.hash, focusIsTrigger: document.activeElement?.getAttribute('aria-label') === lbl, htmlOverflow: document.documentElement.style.overflow }), rowLabel);
  // Cover line + browser Back
  await page.evaluate(() => scrollTo(0, 0));
  const cl = page.locator('.coverline').first();
  await cl.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(900);
  k.coverlineOpen = await page.evaluate(() => ({ open: document.querySelector('dialog.reader').open, hash: location.hash }));
  await page.goBack();
  await page.waitForTimeout(900);
  k.afterBack = await page.evaluate(() => ({ open: document.querySelector('dialog.reader').open, hash: location.hash, focusIsCoverline: document.activeElement?.classList.contains('coverline'), htmlOverflow: document.documentElement.style.overflow }));
  // Second Esc cycle (Chrome close-watcher anti-abuse check)
  await cl.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(800);
  await page.keyboard.press('Escape'); await page.waitForTimeout(800);
  await cl.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(800);
  await page.keyboard.press('Escape'); await page.waitForTimeout(800);
  k.repeatEsc = await page.evaluate(() => ({ open: document.querySelector('dialog.reader').open, hash: location.hash }));
  // Close button
  await cl.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(800);
  await page.locator('dialog.reader .menu-btn').focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(800);
  k.closeBtn = await page.evaluate(() => ({ open: document.querySelector('dialog.reader').open, hash: location.hash, focusIsCoverline: document.activeElement?.classList.contains('coverline') }));

  // Chips
  const chips = page.locator('.chip');
  k.chipsBefore = await chips.evaluateAll((els) => els.map((e) => `${e.textContent.trim()}=${e.getAttribute('aria-pressed')}`));
  await chips.nth(1).focus(); await page.keyboard.press('Space'); await page.waitForTimeout(400);
  k.chipsAfter = await chips.evaluateAll((els) => els.map((e) => `${e.textContent.trim()}=${e.getAttribute('aria-pressed')}`));
  k.chipFocusKept = await page.evaluate(() => document.activeElement?.classList.contains('chip'));
  k.chipGroup = await page.evaluate(() => document.querySelector('.chip').parentElement.getAttribute('role') + ' / ' + document.querySelector('.chip').parentElement.getAttribute('aria-label'));
  k.liveRegion = await page.evaluate(() => document.querySelector('#work [aria-live]')?.textContent);
  await chips.nth(0).click();

  // Topic row -> filter + focus
  await page.locator('.topic-row').nth(2).focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(1200);
  k.topicRow = await page.evaluate(() => ({ focus: document.activeElement.id, pressed: [...document.querySelectorAll('.chip[aria-pressed=true]')].map((c) => c.textContent.trim()) }));

  // Copy email
  await page.locator('#contact .btn-line').focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(300);
  k.copy = await page.evaluate(() => ({ status: document.querySelector('#contact [role=status]').textContent, btn: document.querySelector('#contact .btn-line').textContent }));

  // Full tab order: visibility of focus on every stop
  await page.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur(); });
  const stops = [];
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(60);
    const s = await page.evaluate(() => {
      const a = document.activeElement; if (!a || a === document.body) return null;
      const cs = getComputedStyle(a); const r = a.getBoundingClientRect();
      const head = document.querySelector('.masthead').getBoundingClientRect();
      const coveredByHead = document.querySelector('.masthead').dataset.hidden !== 'true' && !a.closest('.masthead') && r.top < head.bottom && r.bottom > head.top;
      return { el: `${a.tagName.toLowerCase()}.${(a.className?.baseVal ?? a.className).split(' ')[0]}`, text: (a.getAttribute('aria-label') || a.textContent).trim().slice(0, 30), outline: cs.outlineStyle === 'none' ? 'NONE' : `${cs.outlineWidth} ${cs.outlineColor}`, inView: r.bottom > 0 && r.top < innerHeight, coveredByHead, w: Math.round(r.width), h: Math.round(r.height) };
    });
    if (!s) break;
    stops.push(s);
  }
  k.tabStops = stops;
  log('keyboard-1440', k);
  await ctx.close();
}

// Deep link to reader
{
  const { ctx, page } = await open(1440, { hash: '#work/' + 'x' });
  const slug = await page.evaluate(() => document.querySelector('.coverline') && null);
  await ctx.close();
}

// ---------- 3. reduced motion ----------
for (const w of [375, 1440]) {
  const { ctx, page } = await open(w, { reduced: true });
  const res = {};
  const probe = () => page.evaluate(() => {
    const running = document.getAnimations().filter((a) => a.playState === 'running').map((a) => `${a.animationName || a.constructor.name}@${a.effect?.target?.className?.baseVal ?? a.effect?.target?.className}`);
    const faded = [];
    for (const el of document.querySelectorAll('main *, footer *')) {
      if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      let o = 1, e = el, tr = false;
      while (e && e !== document.body) { const cs = getComputedStyle(e); o *= +cs.opacity; if (cs.transform !== 'none' && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(cs.transform)) tr = cs.transform; e = e.parentElement; }
      if (o < 0.99) faded.push(`${el.tagName}.${el.className} o=${o.toFixed(2)}`);
    }
    return { running: [...new Set(running)].slice(0, 20), faded: faded.slice(0, 15), fadedCount: faded.length, intro: getComputedStyle(document.getElementById('intro')).display };
  });
  res.atLoad = await probe();
  await scrollThrough(page);
  res.afterScroll = await probe();
  // transforms during scroll
  await page.evaluate(() => scrollTo(0, 2500)); await page.waitForTimeout(300);
  res.motionStyleAttrs = await page.evaluate(() => [...document.querySelectorAll('[style*="transform"]')].map((e) => `${e.tagName}.${e.className?.baseVal ?? e.className}: ${e.getAttribute('style').slice(0, 60)}`).slice(0, 10));
  log(`reduced-${w}`, res);
  await ctx.close();
}

// ---------- 4. computed contrast (all text) + 5. targets/structure ----------
for (const w of [375, 1440]) {
  const { ctx, page } = await open(w);
  await scrollThrough(page);
  const res = await page.evaluate(() => {
    const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) { const n = c.match(/color\(srgb ([^)]+)\)/); if (n) { const p = n[1].replace('/', ' ').split(/\s+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] ?? 1]; } return null; } const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; };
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

await browser.close();
writeFileSync('qa/a11y-report.json', JSON.stringify(out, null, 1));
