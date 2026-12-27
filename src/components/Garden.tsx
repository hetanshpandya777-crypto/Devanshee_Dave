import { useEffect, useRef } from 'react';
import { offBeat } from '../content/site';
import { reducedMotion } from '../lib/hooks';
import { floraUrl, LEAVES, ROSES } from './flora/foliage';
import { SectionHead } from './ui/SectionHead';

interface Leaf { i: number; rot: number; s: number; born: number; n: number; f: boolean }
interface Vine {
  pts: number[]; gen: number; ph: number; dir: number; amp: number; freq: number; side: number;
  a: number; len: number; max: number; nextLeaf: number; nextBranch: number; alive: boolean; leaves: Leaf[]; w: number;
}
interface Bloom { v: number; i: number; s: number; born: number; k: number }

const MAX_VINES = 48;
const STEP = 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

/** The Garden: real ivy (photographed leaves and roses on drawn stems) that grows, then keeps living. Stems sway in a breeze, leaves flutter, the ivy bends away
    from the pointer, and a click or tap plants a new sprig. Still and fully grown under reduced motion. */
function useGarden(canvasRef: React.RefObject<HTMLCanvasElement | null>, replantRef: React.RefObject<() => void>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const css = getComputedStyle(canvas);
    const still = reducedMotion();

    let W = 0, H = 0, vines: Vine[] = [], blooms: Bloom[] = [], steps = 0, budget = Infinity, raf = 0, live = false, leafCount = 0, tick = 0;
    const t0 = performance.now();
    const pointer = { x: -999, y: -999, on: false };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // Each stem follows a smooth meander (a sine of the distance grown), so stems wave gracefully and never knot.
    // Main stems rise from the soil; side shoots leave them at an angle, arc outwards and curl at the tip.
    const vine = (x: number, y: number, dir: number, gen: number, max: number, side = 1, w = 2): Vine => ({
      pts: [x, y], gen, ph: rnd(0, 6.28), dir, amp: gen ? rnd(0.12, 0.22) : rnd(0.16, 0.26), freq: gen ? rnd(0.018, 0.03) : rnd(0.006, 0.011),
      side, a: dir, len: 0, max, nextLeaf: rnd(10, 20), nextBranch: rnd(70, 110), alive: true, leaves: [], w,
    });
    const seed = () => {
      vines = []; blooms = []; steps = 0; budget = Infinity; leafCount = 0;
      const n = Math.max(3, Math.round(W / 190));
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * W + rnd(-0.12, 0.12) * (W / n);
        vines.push(vine(x, H + 4, -Math.PI / 2 + rnd(-0.12, 0.12), 0, H * rnd(0.55, 0.92), i % 2 ? 1 : -1, rnd(1.8, 2.3)));
      }
    };

    // Growth: each living stem adds one point per step.
    const grow = (time: number) => {
      const born: Vine[] = [];
      vines.forEach((v, vi) => {
        if (!v.alive) return;
        const n = v.pts.length;
        const x = v.pts[n - 2], y = v.pts[n - 1];
        const t = v.len / v.max;
        // Meander about the stem's direction; shoots curl over at the tip like a tendril.
        v.a = v.dir + v.amp * Math.sin(v.len * v.freq + v.ph) + (v.gen ? v.side * 2.4 * t ** 3 : v.side * 0.35 * t ** 2);
        const nx = x + Math.cos(v.a) * STEP, ny = y + Math.sin(v.a) * STEP;
        v.pts.push(nx, ny);
        v.len += STEP;
        if (v.len >= v.nextLeaf && leafCount < 320 && t < 0.97) {
          leafCount++;
          const side = v.leaves.length % 2 ? 1 : -1;
          const s = (v.gen ? 0.42 : 0.6) * (1 - t * 0.45);
          v.leaves.push({ i: v.pts.length / 2 - 1, rot: v.a + Math.PI / 2 + side * rnd(0.85, 1.15), s, born: time, n: (leafCount * 5 + 3) % LEAVES.length, f: side < 0 });
          v.nextLeaf = v.len + (v.gen ? rnd(14, 20) : rnd(20, 28));
        }
        if (v.gen === 0 && v.len >= v.nextBranch && t < 0.8 && vines.length + born.length < MAX_VINES) {
          const side = (v.nextBranch | 0) % 2 ? 1 : -1;
          born.push(vine(nx, ny, v.a + side * rnd(0.6, 0.85), 1, rnd(70, 150) * (1 - t * 0.4), side, v.w * 0.55));
          v.nextBranch = v.len + rnd(90, 140);
        }
        if (v.len >= v.max || nx < -30 || nx > W + 30 || ny < -30) {
          v.alive = false;
          // A rose opens at the end of some shoots.
          if (v.gen === 1 && blooms.length < 7 && Math.random() < 0.35) blooms.push({ v: vi, i: v.pts.length / 2 - 1, s: rnd(0.6, 0.85), born: time, k: blooms.length % 3 });
        }
      });
      vines.push(...born);
      steps++;
      if (!vines.some((v) => v.alive)) budget = steps;
    };

    // Where a point is drawn this frame: a breeze that grows towards the tips, and a push away from the pointer.
    const at = (v: Vine, k: number, time: number): [number, number] => {
      const x = v.pts[k * 2], y = v.pts[k * 2 + 1];
      const along = Math.min(1, k / 160);
      let dx = Math.sin(time * 0.9 + v.ph + y * 0.009) * 5 * along;
      let dy = Math.cos(time * 0.7 + v.ph + x * 0.007) * 2.5 * along;
      if (pointer.on) {
        const px = x - pointer.x, py = y - pointer.y, d = Math.hypot(px, py);
        if (d < 130 && d > 0.1) { const f = (1 - d / 130) ** 2 * 22; dx += (px / d) * f; dy += (py / d) * f; }
      }
      return [x + dx, y + dy];
    };

    // Each real leaf and rose is drawn once into a sprite with its shadow baked in, then stamped with drawImage
    // (far cheaper than a canvas shadow per leaf per frame). Until the photos have loaded, only the stems draw.
    type Sprite = { c: HTMLCanvasElement; ax: number; ay: number; w: number; h: number };
    const SR = 2, PAD = 6;
    const bake = (img: HTMLImageElement, w: number, h: number, ax: number, ay: number): Sprite => {
      const c = document.createElement('canvas');
      c.width = Math.ceil((w + PAD * 2) * SR); c.height = Math.ceil((h + PAD * 2) * SR);
      const g = c.getContext('2d')!;
      g.scale(SR, SR); g.shadowColor = 'rgba(40, 30, 15, 0.34)'; g.shadowBlur = 3; g.shadowOffsetY = 1.5;
      g.imageSmoothingQuality = 'high'; g.drawImage(img, PAD, PAD, w, h);
      return { c, ax: PAD + ax * w, ay: PAD + ay * h, w: w + PAD * 2, h: h + PAD * 2 };
    };
    let leafSprites: Sprite[] = [], roseSprites: Sprite[] = [];
    const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = no; im.src = src; });
    const LEAF_H = 62; // px at s = 0.6 (a grown leaf on a main stem)
    Promise.all([...LEAVES.map((L) => load(floraUrl(`${L.id}-sm`))), ...[ROSES.open, ROSES.half, ROSES.bud].map((R) => load(floraUrl(R.id)))])
      .then((imgs) => {
        leafSprites = LEAVES.map((L, k) => { const h = LEAF_H * L.k; return bake(imgs[k], (h * L.w) / L.h, h, L.ax, L.ay); });
        roseSprites = [ROSES.open, ROSES.half, ROSES.bud].map((R, k) => { const h = 46; return bake(imgs[LEAVES.length + k], (h * R.w) / R.h, h, 0.5, 0.55); });
        if (still || !live) render(0);
      })
      .catch(() => {});
    const drawSprite = (sp: Sprite, x: number, y: number, rot: number, k: number, flip = false) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(flip ? -k : k, k);
      ctx.drawImage(sp.c, -sp.ax, -sp.ay, sp.w, sp.h);
      ctx.restore();
    };

    const grownIn = (born: number, time: number) => (still ? 1 : Math.min(1, Math.max(0, (time - born) / 0.7)) ** 0.6);
    const render = (time: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // Stems taper from the root to the tip: drawn in short runs, each a little finer than the last.
      for (const v of vines) {
        const n = v.pts.length / 2;
        if (n < 2) continue;
        const RUN = 16;
        let [px, py] = at(v, 0, time);
        for (let k0 = 0; k0 < n - 1; k0 += RUN) {
          const k1 = Math.min(n - 1, k0 + RUN);
          const lw = Math.max(0.7, v.w * 1.25 * (1 - (k0 / Math.max(n, v.max / STEP)) * 0.7));
          const path = new Path2D(); path.moveTo(px, py);
          for (let k = k0 + 2; k <= k1; k += 2) { [px, py] = at(v, k, time); path.lineTo(px, py); }
          if ((k1 - k0) % 2) { [px, py] = at(v, k1, time); path.lineTo(px, py); }
          // Bark, then a thin light edge on the upper side: reads as a round, woody stem.
          ctx.strokeStyle = '#4a4128'; ctx.lineWidth = lw; ctx.stroke(path);
          if (lw > 1.1) { ctx.save(); ctx.translate(-0.35, -0.45); ctx.strokeStyle = 'rgba(150, 142, 96, 0.75)'; ctx.lineWidth = lw * 0.32; ctx.stroke(path); ctx.restore(); }
        }
      }
      for (const v of vines) for (const l of v.leaves) {
        const g = grownIn(l.born, time);
        if (g <= 0) continue;
        const [x, y] = at(v, l.i, time);
        const sp = leafSprites[l.n];
        if (sp) drawSprite(sp, x, y, l.rot + Math.sin(time * 1.4 + l.i * 0.37) * 0.1, (l.s / 0.6) * g, l.f);
      }
      for (const b of blooms) { const v = vines[b.v], sp = roseSprites[b.k]; if (!v || !sp) continue; const [x, y] = at(v, b.i, time); drawSprite(sp, x, y, Math.sin(time * 0.5 + b.i) * 0.12, b.s * grownIn(b.born, time)); }
    };

    const frame = () => {
      raf = 0;
      if (!live) return;
      const time = (performance.now() - t0) / 1000;
      for (let k = 0; k < 4 && steps < budget; k++) grow(time); // about 240px a second: you can watch it climb
      // Fully grown and nobody touching it: a gentle 30 fps breeze is plenty.
      if (steps < budget || pointer.on || (tick++ & 1) === 0) render(time);
      raf = requestAnimationFrame(frame);
    };
    const growAll = () => { while (steps < budget && steps < 5000) grow(0); render(0); };
    const start = () => { if (still) growAll(); else if (!raf && live) raf = requestAnimationFrame(frame); };

    const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { const p = local(e); pointer.x = p.x; pointer.y = p.y; pointer.on = true; };
    const onLeave = () => { pointer.on = false; };
    // A click plants a sprig: a short stem that climbs from the spot, puts out a pair of shoots and flowers.
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      if (vines.length >= MAX_VINES + 24) vines.splice(0, 3);
      const sprig = vine(p.x, p.y, -Math.PI / 2 + rnd(-0.25, 0.25), 0, rnd(90, 150), Math.random() < 0.5 ? 1 : -1, 1.3);
      sprig.nextBranch = rnd(30, 50);
      vines.push(sprig);
      blooms.push({ v: vines.length - 1, i: 0, s: 0.75, born: (performance.now() - t0) / 1000, k: 0 });
      budget = Infinity;
      if (still) growAll();
    };
    const host = canvas.parentElement!;
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

    replantRef.current = () => { seed(); if (still) growAll(); };
    size(); seed();
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; start(); }, { rootMargin: '150px 0px' });
    io.observe(canvas);
    let rw = W, rh = H;
    const ro = new ResizeObserver(() => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (Math.abs(w - rw) > 40) { rw = w; rh = h; size(); seed(); start(); }
      else if (Math.abs(h - rh) > 2) { rh = h; size(); if (still) render(0); }
    });
    ro.observe(canvas);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); canvas.removeEventListener('pointerdown', onDown); };
  }, [canvasRef, replantRef]);
}

export function Garden() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const replant = useRef<() => void>(() => {});
  useGarden(canvas, replant);
  return (
    <section id="garden" className="section" data-accent="rose" aria-labelledby="garden-title">
      <div className="wrap">
        <SectionHead id="garden" dek="Off the finance beat" />
        <div className="garden mt-6">
          <canvas ref={canvas} aria-hidden="true" />
          <div className="p-4 sm:p-8 lg:p-12">
            <div className="garden__panel">
              <h1 id="garden-title" className="sec-title garden__title">The <em>garden</em></h1>
              <p className="mt-5 text-[1.1rem] italic">{offBeat.intro} Click or tap anywhere to plant a sprig.</p>
              <ul className="mt-6 border-t border-ink">
                {offBeat.pieces.map((p) => (
                  <li key={p.url} className="border-b border-hair">
                    <a href={p.url} target="_blank" rel="noopener" className="group block py-4 no-underline">
                      <span className="block text-item leading-snug font-[560] transition-colors group-hover:text-[var(--accent)]">{p.title}</span>
                      <span className="kicker text-grey">{p.where}, {p.date} <svg className="arrow-ne" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 12.5L12.5 3.5M5.5 3.5L12.5 3.5L12.5 10.5" /></svg></span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-line mt-6" onClick={() => replant.current()}>Replant the garden</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
