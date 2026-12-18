import { useEffect, useRef } from 'react';
import { offBeat } from '../content/site';
import { reducedMotion } from '../lib/hooks';
import { LEAF, VEINS } from './flora/Flora';
import { SectionHead } from './ui/SectionHead';

interface Leaf { i: number; rot: number; s: number }
interface Vine { pts: number[]; gen: number; ph: number; a: number; life: number; since: number; side: number; alive: boolean; leaves: Leaf[] }
interface Bloom { v: number; i: number; s: number }

const MAX_VINES = 26;
const BUDGET = 1700; // growth steps per planting
const STEP = 2;

/** The Garden: engraved ivy that grows, then keeps living. Stems sway in a breeze, leaves flutter, the ivy bends away
    from the pointer, and a click or tap plants a new sprig. Still and fully grown under reduced motion. */
function useGarden(canvasRef: React.RefObject<HTMLCanvasElement | null>, replantRef: React.RefObject<() => void>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue('--color-ink').trim() || '#161616';
    const paper = css.getPropertyValue('--color-paper').trim() || '#f2efe9';
    const rose = css.getPropertyValue('--color-rose').trim() || '#a8435f';
    const leafPath = new Path2D(LEAF);
    const veinPath = new Path2D(VEINS);
    const still = reducedMotion();

    let W = 0, H = 0, vines: Vine[] = [], blooms: Bloom[] = [], steps = 0, budget = BUDGET, raf = 0, live = false, leafCount = 0, tick = 0;
    const t0 = performance.now();
    const pointer = { x: -999, y: -999, on: false };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const vine = (x: number, y: number, a: number, gen: number, life: number): Vine => ({ pts: [x, y], gen, ph: Math.random() * 10, a, life, since: 0, side: Math.random() < 0.5 ? 1 : -1, alive: true, leaves: [] });
    const seed = () => {
      vines = []; blooms = []; steps = 0; budget = BUDGET; leafCount = 0;
      const n = Math.max(4, Math.round(W / 230));
      for (let i = 0; i < n; i++) vines.push(vine(((i + 0.5) / n) * W + (Math.random() - 0.5) * 60, H + 4, -Math.PI / 2 + (Math.random() - 0.5) * 0.5, 0, 700 + Math.random() * 300));
      vines.push(vine(-4, H * 0.35, 0.1, 0, 520), vine(W + 4, H * 0.6, Math.PI - 0.1, 0, 520));
    };

    // Growth: each living vine adds one point per step.
    const grow = (time: number) => {
      const born: Vine[] = [];
      vines.forEach((v, vi) => {
        if (!v.alive) return;
        const n = v.pts.length;
        const x = v.pts[n - 2], y = v.pts[n - 1];
        let turn = Math.sin(time * 0.6 + v.ph) * 0.02 + (Math.random() - 0.5) * 0.1;
        const up = Math.atan2(Math.sin(-Math.PI / 2 - v.a), Math.cos(-Math.PI / 2 - v.a));
        turn += up * 0.012;
        if (pointer.on) {
          const dist = Math.hypot(pointer.x - x, pointer.y - y);
          let d = Math.atan2(pointer.y - y, pointer.x - x) - v.a;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          turn += dist > 90 ? d * 0.05 : -Math.sign(d || 1) * 0.07;
        }
        v.a += turn;
        const nx = x + Math.cos(v.a) * STEP, ny = y + Math.sin(v.a) * STEP;
        v.pts.push(nx, ny);
        v.since += STEP; v.life -= 1;
        if (v.since > 34 + Math.random() * 16 && leafCount < 320) {
          leafCount++; v.side = -v.side; v.leaves.push({ i: v.pts.length / 2 - 1, rot: v.a + Math.PI / 2 + v.side * 1.1, s: Math.max(0.3, 0.6 - v.gen * 0.07) }); v.since = 0;
        }
        if (Math.random() < 0.004 && vines.length + born.length < MAX_VINES) born.push(vine(nx, ny, v.a + (Math.random() < 0.5 ? -1 : 1) * (0.7 + Math.random() * 0.5), v.gen + 1, v.life * 0.7));
        if (Math.random() < 0.0014 && blooms.length < 6 && v.gen > 0) blooms.push({ v: vi, i: v.pts.length / 2 - 1, s: 0.7 + Math.random() * 0.3 });
        if (v.life <= 0 || nx < -30 || nx > W + 30 || ny < -30 || ny > H + 30) v.alive = false;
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

    // Each leaf is drawn once into a small sprite, then stamped with drawImage (far cheaper than path fills per frame).
    const R = 3, LW = 36, LH = 48;
    const sprite = document.createElement('canvas');
    sprite.width = LW * R; sprite.height = LH * R;
    const sc = sprite.getContext('2d')!;
    sc.scale(R, R); sc.translate(LW / 2, LH - 2); sc.scale(0.55, 0.55);
    sc.fillStyle = paper; sc.fill(leafPath);
    sc.lineWidth = 1.9; sc.strokeStyle = ink; sc.stroke(leafPath);
    sc.globalAlpha = 0.65; sc.lineWidth = 1.2; sc.stroke(veinPath);
    const drawLeaf = (x: number, y: number, rot: number, s: number) => {
      const k = s / 0.55;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.drawImage(sprite, (-LW / 2) * k, (-LH + 2) * k, LW * k, LH * k);
      ctx.restore();
    };
    const drawRose = (x: number, y: number, s: number, spin: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(spin); ctx.scale(s, s);
      ctx.fillStyle = rose; ctx.globalAlpha = 0.2; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1; ctx.strokeStyle = rose; ctx.lineWidth = 1.3 / s;
      for (let k = 0; k < 5; k++) { const a = (k * 72 - 90) * (Math.PI / 180); ctx.beginPath(); ctx.ellipse(Math.cos(a) * 9, Math.sin(a) * 9, 9, 6, a + Math.PI / 2, 0, Math.PI * 2); ctx.stroke(); }
      ctx.beginPath(); for (let r = 1; r < 7; r += 0.25) { const a = r * 1.7; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke();
      ctx.restore();
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const v of vines) {
        const n = v.pts.length / 2;
        if (n < 2) continue;
        ctx.lineWidth = Math.max(0.55, 1.8 - v.gen * 0.4);
        ctx.beginPath();
        for (let k = 0; k < n; k += 2) { const [x, y] = at(v, k, time); if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        const [lx, ly] = at(v, n - 1, time); ctx.lineTo(lx, ly);
        ctx.stroke();
      }
      for (const v of vines) for (const l of v.leaves) { const [x, y] = at(v, l.i, time); drawLeaf(x, y, l.rot + Math.sin(time * 1.6 + l.i * 0.37) * 0.14, l.s); }
      for (const b of blooms) { const v = vines[b.v]; if (!v) continue; const [x, y] = at(v, b.i, time); drawRose(x, y, b.s, Math.sin(time * 0.5 + b.i) * 0.25); }
    };

    const frame = () => {
      raf = 0;
      if (!live) return;
      const time = (performance.now() - t0) / 1000;
      const n = steps < 380 ? 10 : 2; // the first stretch grows quickly, then a living pace
      for (let k = 0; k < n && steps < budget; k++) grow(time);
      // Fully grown and nobody touching it: a gentle 30 fps breeze is plenty.
      if (steps < budget || pointer.on || (tick++ & 1) === 0) render(time);
      raf = requestAnimationFrame(frame);
    };
    const growAll = () => { while (steps < budget) grow(0); render(0); };
    const start = () => { if (still) growAll(); else if (!raf && live) raf = requestAnimationFrame(frame); };

    const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { const p = local(e); pointer.x = p.x; pointer.y = p.y; pointer.on = true; };
    const onLeave = () => { pointer.on = false; };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      for (let k = 0; k < 3; k++) vines.push(vine(p.x, p.y, Math.random() * Math.PI * 2, 1, 160 + Math.random() * 120));
      blooms.push({ v: vines.length - 1, i: 0, s: 0.9 });
      budget = Math.max(budget, steps + 300);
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
              <h2 id="garden-title" className="sec-title garden__title">The <em>garden</em></h2>
              <p className="mt-5 text-[1.1rem] italic">{offBeat.intro} Click anywhere to plant a sprig.</p>
              <ul className="mt-6 border-t border-ink">
                {offBeat.pieces.map((p) => (
                  <li key={p.url} className="border-b border-hair">
                    <a href={p.url} target="_blank" rel="noopener" className="group block py-4 no-underline">
                      <span className="block text-item leading-snug font-semibold transition-colors group-hover:text-[var(--accent)]">{p.title}</span>
                      <span className="kicker text-grey">{p.where}, {p.date} <span className="arrow-ne" aria-hidden="true">↗</span></span>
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
