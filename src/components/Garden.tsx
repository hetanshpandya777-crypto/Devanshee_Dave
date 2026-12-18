import { useEffect, useRef } from 'react';
import { offBeat } from '../content/site';
import { reducedMotion } from '../lib/hooks';
import { LEAF, VEINS } from './flora/Flora';
import { SectionHead } from './ui/SectionHead';

type Tip = { x: number; y: number; a: number; gen: number; life: number; since: number; side: number; ph?: number };

const MAX_TIPS = 24;
const BUDGET = 2600; // growth steps per planting season

/** The Garden: engraved ivy that grows across the page and steers toward the pointer. Click or tap to plant a sprig. */
function useGarden(canvasRef: React.RefObject<HTMLCanvasElement | null>, replantRef: React.RefObject<() => void>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue('--color-ink').trim() || '#161616';
    const paper = css.getPropertyValue('--color-paper').trim() || '#f2efe9';
    const rose = css.getPropertyValue('--color-rose').trim() || '#a8435f';
    const leaf = new Path2D(LEAF);
    const veins = new Path2D(VEINS);
    const still = reducedMotion();

    let W = 0, H = 0, tips: Tip[] = [], steps = 0, budget = BUDGET, roses = 0, raf = 0, live = false, t0 = 0;
    const target = { x: 0, y: 0, active: false };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const drawLeaf = (x: number, y: number, rot: number, s: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
      ctx.fillStyle = paper; ctx.fill(leaf);
      ctx.lineWidth = 1.05 / s; ctx.strokeStyle = ink; ctx.stroke(leaf);
      ctx.globalAlpha = 0.7; ctx.lineWidth = 0.7 / s; ctx.stroke(veins);
      ctx.restore();
    };
    const drawRose = (x: number, y: number, s: number) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = rose; ctx.globalAlpha = 0.2; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1; ctx.strokeStyle = rose; ctx.lineWidth = 1.3 / s;
      for (let k = 0; k < 5; k++) { const a = (k * 72 - 90) * (Math.PI / 180); ctx.beginPath(); ctx.ellipse(Math.cos(a) * 9, Math.sin(a) * 9, 9, 6, a + Math.PI / 2, 0, Math.PI * 2); ctx.stroke(); }
      ctx.beginPath(); for (let r = 1; r < 7; r += 0.25) { const a = r * 1.7; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke();
      ctx.restore();
    };
    const step = () => {
      const time = (performance.now() - t0) / 1000;
      const next: Tip[] = [];
      for (const p of tips) {
        p.ph ??= Math.random() * 10;
        // Each vine wanders on its own slow curve with a gentle upward pull; with a pointer present it reaches
        // toward it, then curls away once it arrives instead of knotting.
        let turn = Math.sin(time * 0.6 + p.ph) * 0.016 + (Math.random() - 0.5) * 0.1;
        const up = Math.atan2(Math.sin(-Math.PI / 2 - p.a), Math.cos(-Math.PI / 2 - p.a));
        turn += up * 0.012;
        if (target.active) {
          const dist = Math.hypot(target.x - p.x, target.y - p.y);
          let d = Math.atan2(target.y - p.y, target.x - p.x) - p.a;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          turn += dist > 70 ? d * 0.06 : -Math.sign(d || 1) * 0.08;
        }
        p.a += turn;
        const nx = p.x + Math.cos(p.a) * 1.5, ny = p.y + Math.sin(p.a) * 1.5;
        ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(0.55, 1.8 - p.gen * 0.4);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
        p.x = nx; p.y = ny; p.since += 1.5; p.life -= 1;
        if (p.since > 30 + Math.random() * 18) { p.side = -p.side; drawLeaf(nx, ny, p.a + Math.PI / 2 + p.side * 1.1, Math.max(0.3, 0.6 - p.gen * 0.07)); p.since = 0; }
        if (Math.random() < 0.0035 && tips.length + next.length < MAX_TIPS) next.push({ x: nx, y: ny, a: p.a + (Math.random() < 0.5 ? -1 : 1) * (0.7 + Math.random() * 0.5), gen: p.gen + 1, life: p.life * 0.7, since: 0, side: -p.side });
        if (Math.random() < 0.0012 && roses < 6 && p.gen > 0) { drawRose(nx, ny, 0.7 + Math.random() * 0.3); roses++; }
        const inside = nx > -30 && nx < W + 30 && ny > -30 && ny < H + 30;
        if (p.life > 0 && inside) next.push(p);
      }
      tips = next; steps++;
    };
    const seed = () => {
      ctx.clearRect(0, 0, W, H);
      tips = []; steps = 0; budget = BUDGET; roses = 0;
      const n = Math.max(4, Math.round(W / 220));
      for (let i = 0; i < n; i++) tips.push({ x: ((i + 0.5) / n) * W + (Math.random() - 0.5) * 60, y: H + 4, a: -Math.PI / 2 + (Math.random() - 0.5) * 0.5, gen: 0, life: 1100 + Math.random() * 600, since: 0, side: 1 });
      tips.push({ x: -4, y: H * 0.35, a: 0.1, gen: 0, life: 700, since: 0, side: 1 }, { x: W + 4, y: H * 0.6, a: Math.PI - 0.1, gen: 0, life: 700, since: 0, side: -1 });
    };
    const loop = () => {
      raf = 0;
      if (!live) return;
      // The first stretch grows fast (spread over frames, only once the garden is on screen), then it slows to a living pace.
      const n = steps < 420 ? 30 : 3;
      for (let k = 0; k < n; k++) if (tips.length && steps < budget) step();
      if (tips.length && steps < budget) raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf && live && !still) raf = requestAnimationFrame(loop); };
    const grownAtOnce = () => { while (tips.length && steps < budget) step(); };

    const plant = (x: number, y: number) => {
      for (let k = 0; k < 3; k++) tips.push({ x, y, a: Math.random() * Math.PI * 2, gen: 1, life: 260 + Math.random() * 200, since: 10, side: k % 2 ? 1 : -1 });
      budget = Math.max(budget, steps + 700);
      drawRose(x, y, 0.9);
      if (still) grownAtOnce(); else kick();
    };
    const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { const p = local(e); target.x = p.x; target.y = p.y; target.active = true; kick(); };
    const onLeave = () => { target.active = false; };
    const onDown = (e: PointerEvent) => { const p = local(e); plant(p.x, p.y); };
    const host = canvas.parentElement!;
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

    replantRef.current = () => { seed(); if (still) grownAtOnce(); else kick(); };
    size(); seed(); t0 = performance.now();
    let drawn = false;
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live && still && !drawn) { drawn = true; grownAtOnce(); } kick(); }, { rootMargin: '200px 0px' });
    io.observe(canvas);
    let rw = W;
    const ro = new ResizeObserver(() => { if (Math.abs(canvas.clientWidth - rw) > 40) { rw = canvas.clientWidth; size(); seed(); if (still) grownAtOnce(); else kick(); } });
    ro.observe(canvas);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); canvas.removeEventListener('pointerdown', onDown); };
  }, [canvasRef, replantRef]);
}

export function Garden() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const replant = useRef<() => void>(() => {});
  useGarden(canvas, replant);
  return (
    <section id="garden" className="section" data-accent="rose" aria-labelledby="garden-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="garden" dek="Off the finance beat" />
        <div className="garden mt-6">
          <canvas ref={canvas} aria-hidden="true" />
          <div className="p-4 sm:p-8">
            <div className="garden__panel">
              <h2 id="garden-title" className="sec-title">The <em>garden</em></h2>
              <p className="mt-4 text-[1.05rem] italic">{offBeat.intro} Click anywhere to plant a sprig.</p>
              <ul className="mt-5 border-t border-ink">
                {offBeat.pieces.map((p) => (
                  <li key={p.url} className="border-b border-hair">
                    <a href={p.url} target="_blank" rel="noopener" className="group block py-3 no-underline" data-cursor="Read">
                      <span className="block text-item leading-snug font-medium transition-colors group-hover:text-[var(--accent)]">{p.title}</span>
                      <span className="kicker text-grey">{p.where}, {p.date} ↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-line mt-5" onClick={() => replant.current()}>Replant the garden</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
