import { floraUrl, leafFor } from '../components/flora/foliage';
// Site-wide behaviour. Runs on every page (Astro view transitions: init on astro:page-load, clean up on astro:before-swap).
type Cleanup = () => void;
let cleanups: Cleanup[] = [];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Old one-page links (#work/<slug>, #/archive, #about …) land on the new pages. */
function redirectOldHashes() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (!h) return;
  const base = (document.querySelector('a.monogram') as HTMLAnchorElement | null)?.getAttribute('href') ?? '/';
  if (location.pathname !== base) return; // only the old one-page front page used these hashes
  const m = h.match(/^(?:work|archive(?:\/read)?|read)\/([\w-]+)/) || h.match(/^[\w-]+\/read\/([\w-]+)/);
  if (m) return location.replace(`${base}work/${m[1]}/`);
  const map: Record<string, string> = { cover: '', about: 'about/', profile: 'about/', writes: 'services/', beats: 'services/', work: 'work/', archive: 'work/', approach: 'approach/', method: 'approach/', journey: 'experience/', record: 'experience/', garden: 'garden/', 'off-beat': 'garden/', contact: 'contact/', classifieds: 'contact/' };
  if (h in map && map[h]) location.replace(base + map[h]);
}

/* The intro: the press slows (the counter falls with it); any click or key skips it; it is removed once played. */
let introDone = false;
function intro() {
  const el = document.getElementById('intro');
  if (!el || introDone || document.documentElement.classList.contains('intro-seen')) { introDone = true; return; }
  introDone = true;
  const done = () => document.documentElement.classList.add('intro-seen');
  // Any click, key, wheel or touch skips straight to the page.
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(ev, done, { once: true, passive: true });
  // The run starts once the fonts are in (see Base.astro); the counter and the end timer start with it.
  const go = (window as unknown as { __pressGo?: Promise<void> }).__pressGo ?? Promise.resolve();
  go.then(() => { setTimeout(done, 2650); count(); });
}
function count() {
  const el = document.getElementById('intro');
  if (!el) return;
  const n = el.querySelector<HTMLElement>('[data-press-count]');
  if (!n) return;
  const t0 = performance.now(), from = 12400, to = 1;
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / 1900), e = 1 - Math.pow(1 - k, 3);
    n.textContent = Math.round(from + (to - from) * e).toLocaleString('en-IN');
    if (k < 1 && !document.documentElement.classList.contains('intro-seen')) requestAnimationFrame(tick);
    else { const st = n.parentElement!; st.innerHTML = `<span class="pressbar__dot is-still"></span>Off the press · Edition No. ${st.dataset.edition}`; }
  };
  requestAnimationFrame(tick);
}

/* In-page jumps (Back to the top, Skip to content, Read it here): scroll and move focus without leaving a #fragment in
   the address, so a later refresh is a clean load and the press runs again. A leftover #main or #top is tidied away. */
let jumpsBound = false;
function jumps() {
  if (/^#(main|top)$/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
  if (jumpsBound) return;
  jumpsBound = true;
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
    const target = id ? document.getElementById(id) : document.body;
    if (!target) return;
    e.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (a.hasAttribute('data-to-top') || id === 'main' || id === 'top') scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    else target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }, true);
}

/* Live date on every dateline (the build date is the fallback). */
function today() {
  const d = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  document.querySelectorAll('[data-today]').forEach((n) => (n.textContent = d));
}

/* Mark the current section in the tabs and the Sections menu. */
function markActive() {
  const path = location.pathname.replace(/\/+$/, '/');
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    const href = new URL(a.href).pathname;
    const home = href.split('/').filter(Boolean).length <= 1;
    const on = home ? path === href : path.startsWith(href);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

/* Header: compacts away on scroll down, returns on scroll up (once; the header persists across pages). */
let headerBound = false;
function header() {
  const bar = document.querySelector<HTMLElement>('[data-tabs]');
  if (!bar || headerBound) return;
  headerBound = true;
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < 120) bar.dataset.hidden = 'false';
    else if (y > last + 6) bar.dataset.hidden = 'true';
    else if (y < last - 6) bar.dataset.hidden = 'false';
    last = y;
  }, { passive: true });
  const dlg = bar.querySelector<HTMLDialogElement>('#contents')!;
  const open = bar.querySelector<HTMLButtonElement>('[data-menu-open]')!;
  open.addEventListener('click', () => { dlg.showModal(); open.setAttribute('aria-expanded', 'true'); });
  bar.querySelector('[data-menu-close]')!.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => open.setAttribute('aria-expanded', 'false'));
  dlg.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => dlg.close()));
}

/* Ivy: grows once on first view, sways only while on screen. */
function ivy() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    e.target.classList.toggle('is-live', e.isIntersecting);
    if (e.isIntersecting) e.target.classList.add('is-grown');
  }), { rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.ivy-grow, [data-live]').forEach((n) => io.observe(n));
  cleanups.push(() => io.disconnect());
}

/* Reveal on scroll (stage items, fleurons that draw themselves). */
function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.stage-item, .draw, .reveal').forEach((n) => io.observe(n));
  cleanups.push(() => io.disconnect());
}

/* Pointer tilt / parallax for 3D pieces ([data-tilt] tilts itself; [data-depth] layers shift by depth). */
function pointer3d() {
  if (!fine() || reduced()) return;
  const scenes = document.querySelectorAll<HTMLElement>('[data-scene]');
  const handlers: [HTMLElement, (e: PointerEvent) => void, () => void][] = [];
  scenes.forEach((scene) => {
    const move = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      scene.style.setProperty('--px', x.toFixed(3));
      scene.style.setProperty('--py', y.toFixed(3));
    };
    const leave = () => { scene.style.setProperty('--px', '0'); scene.style.setProperty('--py', '0'); };
    scene.addEventListener('pointermove', move); scene.addEventListener('pointerleave', leave);
    handlers.push([scene, move, leave]);
  });
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
      card.style.setProperty('--tx', `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
    };
    const leave = () => { card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg'); };
    card.addEventListener('pointermove', move); card.addEventListener('pointerleave', leave);
    handlers.push([card, move, leave]);
  });
  cleanups.push(() => handlers.forEach(([el, m, l]) => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l); }));
}

/* Copy email (+ the paper plane on the Letters page). */
function letters() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const status = document.getElementById(btn.dataset.status ?? '');
    const send = () => document.querySelector('[data-plane]')?.classList.add('is-flying');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy!); btn.textContent = 'Copied'; if (status) status.textContent = `${btn.dataset.copy} is on your clipboard.`; send(); }
      catch { if (status) status.textContent = 'Copy didn’t work. Select the address instead.'; }
      setTimeout(() => { btn.textContent = 'Copy email'; document.querySelector('[data-plane]')?.classList.remove('is-flying'); }, 2600);
    });
  });
  document.querySelectorAll('[data-mailto]').forEach((a) => a.addEventListener('click', () => document.querySelector('[data-plane]')?.classList.add('is-flying')));
}

/* The inquiry form on the Letters page. The site is static (GitHub Pages), so "Send Inquiry" checks the fields and opens
   the visitor's email app with the inquiry written out. The message also appears on the page with a copy button, for
   visitors without an email app. A filled-in hidden field (bots fill every field) quietly stops the send. */
function inquiry() {
  const form = document.querySelector<HTMLFormElement>('[data-inquiry]');
  if (!form) return;
  const to = (document.querySelector<HTMLAnchorElement>('[data-mailto]')?.href ?? '').replace(/^mailto:/, '');
  const type = new URLSearchParams(location.search).get('type');
  const select = form.elements.namedItem('type') as HTMLSelectElement;
  if (type && [...select.options].some((o) => o.value === type)) select.value = type;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement;
  const err = (el: HTMLInputElement, msg: string) => {
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const out = document.getElementById(`${el.id}-err`);
    if (out) out.textContent = msg;
  };
  const check = (focus = true) => {
    const name = field('name') as HTMLInputElement, email = field('email') as HTMLInputElement;
    const e1 = name.value.trim() ? '' : 'Enter your name.';
    const e2 = !email.value.trim() ? 'Enter your work email.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Enter an email address like name@company.com.';
    err(name, e1); err(email, e2);
    if (focus) { if (e1) name.focus(); else if (e2) email.focus(); }
    return !e1 && !e2;
  };
  ['name', 'email'].forEach((n) => field(n).addEventListener('blur', () => { if (field(n).getAttribute('aria-invalid') === 'true') check(false); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (field('website').value) return;
    if (!check()) return;
    const v = (n: string) => field(n).value.trim();
    const subject = `Project inquiry${v('type') ? `: ${v('type')}` : ''} from ${v('name')}`;
    const lines = [`Name: ${v('name')}`, `Work email: ${v('email')}`];
    if (v('company')) lines.push(`Company / publication: ${v('company')}`);
    if (v('type')) lines.push(`Project type: ${v('type')}`);
    lines.push('', 'Project brief & timeline:', v('brief') || '(to follow)');
    const body = lines.join('\n');
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector('[data-plane]')?.classList.add('is-flying');
    const done = form.querySelector<HTMLElement>('[data-inquiry-done]')!;
    (form.querySelector('[data-inquiry-text]') as HTMLTextAreaElement).value = `To: ${to}\nSubject: ${subject}\n\n${body}`;
    form.querySelector('[data-inquiry-status]')!.textContent = 'Your inquiry is written out in your email app. Press send there to deliver it.';
    done.hidden = false;
  });
  form.querySelector('[data-inquiry-copy]')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement, text = form.querySelector('[data-inquiry-text]') as HTMLTextAreaElement;
    try { await navigator.clipboard.writeText(text.value); btn.textContent = 'Copied'; }
    catch { text.select(); btn.textContent = 'Press Ctrl+C to copy'; }
    setTimeout(() => (btn.textContent = 'Copy message'), 2600);
  });
}

/* The reading vine in the margin grows with scroll. */
let vineBound = false;
function vine() {
  const el = document.querySelector<HTMLElement>('.vine-progress');
  if (!el) return;
  if (!el.dataset.ready) {
    el.dataset.ready = '1';
    // The stem stretches to the page height; the real leaves are separate images so they never stretch with it.
    const stem = () => `<svg viewBox="0 0 32 1000" preserveAspectRatio="none" class="ivy ivy--real"><path class="stem" vector-effect="non-scaling-stroke" d="M16 0 ${Array.from({ length: 8 }, (_, i) => `C${i % 2 ? 6 : 26} ${i * 125 + 40} ${i % 2 ? 26 : 6} ${i * 125 + 85} 16 ${i * 125 + 125}`).join(' ')}"/></svg>${Array.from({ length: 8 }, (_, i) => `<img class="vine-progress__leaf" src="${floraUrl(`${leafFor(i).id}-sm`)}" alt="" style="top:${((i * 125 + 62) / 10).toFixed(1)}%;--r:${i % 2 ? 62 : -62}deg">`).join('')}`;
    el.innerHTML = `<div class="vine-progress__track">${stem()}</div><div class="vine-progress__clip"><div class="vine-progress__inner">${stem()}</div></div>`;
  }
  if (vineBound) return;
  vineBound = true;
  const on = () => { const max = document.documentElement.scrollHeight - innerHeight; el.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0)); };
  addEventListener('scroll', on, { passive: true });
  document.addEventListener('astro:page-load', on);
  on();
}

function init() {
  redirectOldHashes();
  jumps();
  intro();
  today();
  markActive();
  header();
  ivy();
  reveals();
  pointer3d();
  letters();
  inquiry();
  vine();
}
document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => { cleanups.forEach((c) => c()); cleanups = []; });
