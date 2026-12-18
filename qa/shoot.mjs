// QA screenshots: node qa/shoot.mjs <round> [url]
// Full-page + first-screen shots at six widths into ./qa, plus console errors and horizontal overflow per width.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';

const round = process.argv[2] || 'r1';
const url = process.argv[3] || 'http://localhost:4173/Devanshee_Dave/';
const widths = (process.env.WIDTHS || '375,390,768,1024,1440,1920').split(',').map(Number);
const exe = ['chromium-1255/chrome-win64/chrome.exe'].map((p) => `${process.env.LOCALAPPDATA}/ms-playwright/${p}`).find(existsSync);

const browser = await chromium.launch({ executablePath: exe });
const report = [];
for (const w of widths) {
  const h = w < 768 ? 812 : w < 1200 ? 1024 : 900;
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 1024 });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript(() => sessionStorage.setItem('dd-intro', '1'));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `qa/${round}-${w}-fold.png` });
  // Scroll through so every in-view reveal fires, then shoot the full page.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(h * 0.6)) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(900);
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(500);
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.right > vw + 1 && cs.position !== 'fixed' && r.width > 0 && !e.closest('svg') && !e.closest('dialog'); });
    return { scrollW: document.documentElement.scrollWidth, vw, offenders: bad.slice(0, 5).map((e) => `${e.tagName}.${String(e.className).slice(0, 40)} r=${Math.round(e.getBoundingClientRect().right)}`) };
  });
  await page.screenshot({ path: `qa/${round}-${w}-full.png`, fullPage: true });
  report.push({ w, errors, overflow });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
