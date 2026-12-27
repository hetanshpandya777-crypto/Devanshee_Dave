// Renders public/og.png (1200x630) and public/apple-touch-icon.png (180x180) with the site's own fonts.
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { writeFileSync, mkdirSync } from 'node:fs';
const exe = `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1255/chrome-win64/chrome.exe`;
const font = (f) => pathToFileURL(`public/fonts/${f}`).href;
mkdirSync('qa/tmp', { recursive: true });
const head = `<style>
@font-face{font-family:B;src:url(${font('pinyon-script.woff2')})}
@font-face{font-family:N;src:url(${font('montserrat-var.woff2')});font-weight:100 900}
@font-face{font-family:NI;src:url(${font('newsreader-var-italic.woff2')});font-weight:200 800}
@font-face{font-family:M;src:url(${font('montserrat-var.woff2')});font-weight:100 900}
*{margin:0;box-sizing:border-box} body{background:#f2efe9;color:#161616;font-family:N}
.k{font-family:M;font-weight:800;letter-spacing:.16em;text-transform:uppercase;font-size:15px}
</style>`;
const og = `<!doctype html><html><head>${head}</head><body style="width:1200px;height:630px;padding:44px 64px;position:relative">
<div style="display:flex;gap:6px;position:absolute;top:0;left:64px">${['#161616','#4e5e2f','#7c1f2d','#1f3b63','#c08a28','#1d6566','#a8435f','#b13a27'].map(c=>`<span style="width:58px;height:12px;background:${c}"></span>`).join('')}</div>
<div style="text-align:center;font-family:B;font-size:104px;line-height:1.25;margin-top:14px">Devanshee Dave</div>
<div style="border-top:4px double #161616;border-bottom:1px solid #161616;margin-top:18px;padding:8px 0;display:flex;justify-content:space-between" class="k"><span>Financial Journalist · Editor · Content Strategist</span><span>India · U.K. · U.S. · Canada</span></div>
<div style="font-weight:800;font-size:60px;letter-spacing:-.045em;line-height:1.02;margin-top:30px">Translating Complex Finance into</div>
<div style="background:#161616;color:#f2efe9;font-family:NI;font-style:italic;font-size:70px;letter-spacing:-.02em;line-height:1.12;padding:12px 18px 14px;margin-top:12px;width:fit-content">Clear, Compelling Narratives.</div>
<div style="position:absolute;left:64px;right:64px;bottom:44px;border-top:1px solid #161616;padding-top:14px;font-family:NI;font-style:italic;font-size:28px;color:#57534c">9.7+ years across capital markets, trade finance, fintech and personal finance.</div>
</body></html>`;
const sealSvg = (fg, bg, spot) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><rect width="120" height="120" fill="${bg}"/><circle cx="60" cy="60" r="54" fill="none" stroke="${fg}" stroke-width="2.4"/><circle cx="60" cy="60" r="49" fill="none" stroke="${fg}" stroke-width="0.9"/><text x="62" y="90" text-anchor="middle" style="font-family:B;font-size:74px" fill="${spot}" opacity=".9">D</text><text x="59" y="87" text-anchor="middle" style="font-family:B;font-size:74px" fill="${fg}">D</text></svg>`;
const icon = `<!doctype html><html><head>${head}</head><body style="width:180px;height:180px;margin:0">${sealSvg('#f2efe9', '#161616', '#e07a62')}</body></html>`;
const fav = `<!doctype html><html><head>${head}</head><body style="width:64px;height:64px;margin:0">${sealSvg('#f2efe9', '#161616', '#e07a62')}</body></html>`;
// Per-article cards: kicker, headline, outlet. Data from the content collection (src/data/work/*.json).
import { readdirSync, readFileSync } from 'node:fs';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const articles = readdirSync('src/data/work').filter((f) => f.endsWith('.json')).map((f) => ({ slug: f.replace('.json', ''), ...JSON.parse(readFileSync(`src/data/work/${f}`, 'utf8')) }));
mkdirSync('public/og', { recursive: true });
const card = (a) => `<!doctype html><html><head>${head}</head><body style="width:1200px;height:630px;padding:48px 64px;position:relative;display:flex;flex-direction:column">
<div style="display:flex;gap:6px;position:absolute;top:0;left:64px">${['#161616','#4e5e2f','#7c1f2d','#1f3b63','#c08a28','#1d6566','#a8435f','#b13a27'].map(c=>`<span style="width:58px;height:12px;background:${c}"></span>`).join('')}</div>
<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px double #161616;padding:14px 0 10px"><span style="font-family:B;font-size:46px;line-height:1.2">Devanshee Dave</span><span class="k">The Archive</span></div>
<div class="k" style="color:#1f3b63;margin-top:34px">${esc(a.kind === 'sample' ? 'Portfolio sample' : a.outlet)} · ${esc(a.format)}</div>
<div style="font-weight:800;font-size:${a.title.length > 90 ? 50 : a.title.length > 60 ? 60 : 72}px;letter-spacing:-.045em;line-height:1.02;margin-top:16px">${esc(a.title)}</div>
<div style="margin-top:auto;font-family:NI;font-style:italic;font-size:26px;color:#57534c;border-top:1px solid #161616;padding-top:14px">${esc(a.summary.length > 140 ? a.summary.slice(0, 137) + '…' : a.summary)}</div>
</body></html>`;
const b = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
for (const [html, w, h, out] of [[og, 1200, 630, 'public/og.png'], [icon, 180, 180, 'public/apple-touch-icon.png'], [fav, 64, 64, 'public/favicon.png'], ...articles.map((a) => [card(a), 1200, 630, `public/og/${a.slug}.png`])]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const file = `qa/tmp/${out.replace(/[\\/]/g, '_')}.html`; writeFileSync(file, html);
  await p.goto(pathToFileURL(file).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: out }); await p.close();
}
await b.close(); console.log('og + icon written');
