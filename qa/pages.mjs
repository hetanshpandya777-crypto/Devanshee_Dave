// Full-page screenshots of every page: node qa/pages.mjs <round> [baseUrl]   (WIDTHS=375,1440)
import { chromium } from 'playwright';
const round = process.argv[2] || 'p1';
const base = process.argv[3] || 'http://localhost:4173/Devanshee_Dave/';
const widths = (process.env.WIDTHS || '375,1440').split(',').map(Number);
const pages = (process.env.PAGES ?? ',work/,work/bonds-vs-fds/,about/,services/,approach/,experience/,garden/,contact/,nope/').split(',');
const b = await chromium.launch({ executablePath: `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe` });
for (const w of widths) for (const p of pages) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 812 : 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.addInitScript(() => sessionStorage.setItem('dd-intro', '1'));
  await page.goto(`${base}${p}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1500);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 500) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(90); }
  await page.waitForTimeout(1600); await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.screenshot({ path: `qa/${round}-${w}-${(p || 'front').replace(/\//g, '_')}.png`, fullPage: true });
  console.log(w, p || 'front', 'errors', errors.length, errors.slice(0, 1), 'overflow', ov, 'title', (await page.title()).slice(0, 50));
  await ctx.close();
}
await b.close();
