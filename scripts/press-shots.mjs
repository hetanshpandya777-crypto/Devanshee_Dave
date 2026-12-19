// Captures the top screen of each section page for the "Off the press" intro, at phone, tablet and desktop sizes,
// then writes motion-blurred WebP strips to public/press/{m,t,d}/. Run against a running preview:
//   npm run preview   (in another terminal)
//   node scripts/press-shots.mjs http://localhost:4173/Devanshee_Dave/
// Re-run whenever those pages change. Blurring is done by scripts/press-blur.py (Pillow).
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4173/Devanshee_Dave/';
const pages = ['work/', 'about/', 'services/', 'approach/', 'experience/', 'garden/']; // nearest the front page first
const sizes = { m: [390, 844], t: [834, 1112], d: [1440, 900] };
const exe = process.env.PLAYWRIGHT_CHROME || `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe`;
const b = await chromium.launch({ executablePath: exe });
mkdirSync('qa/tmp/press-raw', { recursive: true });
for (const [k, [w, h]] of Object.entries(sizes)) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  for (const [i, path] of pages.entries()) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.evaluate(() => { document.documentElement.classList.add('intro-seen'); document.querySelectorAll('.stage-item, .reveal, .draw').forEach((n) => n.classList.add('is-in')); });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(900);
    await p.screenshot({ path: `qa/tmp/press-raw/${k}-${i + 1}.png` });
  }
  await p.close();
}
await b.close();
execFileSync('python', ['scripts/press-blur.py'], { stdio: 'inherit' });
