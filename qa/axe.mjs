// axe-core WCAG 2.2 AA scan at 375 and 1440 (after scrolling, so every section has rendered).
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const b = await chromium.launch({ executablePath: `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe` });
const pages = (process.env.PAGES ?? ',work/,work/bonds-vs-fds/,work/april-tax-planning/,about/,services/,approach/,experience/,garden/,contact/').split(',');
for (const w of [375, 1440]) for (const pg of pages) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('dd-intro', '1'));
  await p.goto(`http://localhost:4173/Devanshee_Dave/${pg}`, { waitUntil: 'networkidle' });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 600) { await p.evaluate((yy) => scrollTo(0, yy), y); await p.waitForTimeout(80); }
  await p.waitForTimeout(1200);
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  console.log(`== ${w} ${pg || 'front'}: ${r.violations.length} violations`);
  for (const v of r.violations) console.log(`  [${v.impact}] ${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' :: ' + (n.any[0]?.message || '').slice(0, 110)).join(' | ')}`);
  await ctx.close();
}
await b.close();
