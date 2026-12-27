import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { floraUrl, leafFor, LEAF_UNITS, ROSES } from './foliage';

/* Real ivy: photographed leaves (see foliage.ts) set along a drawn stem, with a soft shadow so they sit on the paper.
   Leaves are placed along a cubic-bezier stem with plain maths, so there is no DOM measuring and no layout shift.
   Motion: leaves unfurl on first view (.ivy-grow → .is-grown), sway while on screen (.is-live), stand still under reduced motion. */

export type Seg = [number, number, number, number, number, number, number, number];
export interface LeafSpec { t: number; side: 1 | -1; s?: number; spread?: number }

// Common ivy (Hedera helix): five smooth, rounded-triangular lobes and pale palmate veins.
export const LEAF =
  'M0 -6 C6 -5 13 -8 16 -14 C14 -17 11 -18 9 -19 C12 -22 14 -26 13 -30 C10 -31 7 -30 5 -30 C5 -36 3 -41 0 -44 C-3 -41 -5 -36 -5 -30 C-7 -30 -10 -31 -13 -30 C-14 -26 -12 -22 -9 -19 C-11 -18 -14 -17 -16 -14 C-13 -8 -6 -5 0 -6 Z';
export const VEINS = 'M0 -6 L0 -39 M0 -8 L11 -27 M0 -8 L-11 -27 M0 -8 L13 -14 M0 -8 L-13 -14';

function bez(seg: Seg, t: number) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = seg;
  const u = 1 - t;
  const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
  const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
  const dx = 3 * u * u * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t * t * (x3 - x2);
  const dy = 3 * u * u * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t * t * (y3 - y2);
  return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
}

/** t runs 0..1 across all segments. */
export function pointOn(segs: Seg[], t: number) {
  const n = segs.length;
  const f = Math.min(Math.max(t, 0), 0.9999) * n;
  const i = Math.floor(f);
  return bez(segs[i], f - i);
}

export const pathOf = (segs: Seg[]) =>
  segs.map((s, i) => `${i === 0 ? `M${s[0]} ${s[1]} ` : ''}C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}`).join(' ');

/** One real ivy leaf; origin (0,0) is where its stalk joins the stem, pointing up. `flip` mirrors it, so leaves on
    either side of a stem face outwards. `size` picks the small (112px) or full (320px) photo. */
export function IvyLeaf({ x, y, rot, s = 1, i = 0, flip = false, size = 'sm' }: { x: number; y: number; rot: number; s?: number; i?: number; flip?: boolean; size?: 'sm' | 'lg' }) {
  const L = leafFor(i);
  const h = LEAF_UNITS * L.k, w = (h * L.w) / L.h;
  const origin = { ['--ox' as string]: `${(L.ax * 100).toFixed(1)}%`, ['--oy' as string]: `${(L.ay * 100).toFixed(1)}%` };
  const sway: CSSProperties = {
    ...origin,
    ['--amp' as string]: `${3 + (i % 3) * 1.5}deg`,
    ['--dur' as string]: `${5 + (i % 4) * 0.9}s`,
    ['--delay' as string]: `${-(i * 0.7)}s`,
  };
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${flip ? -s : s} ${s})`}>
      <g className="leaf-g" style={sway}>
        <g className="unfurl" style={{ ...origin, ['--g' as string]: `${0.15 + i * 0.07}s` }}>
          <image href={floraUrl(size === 'lg' ? L.id : `${L.id}-sm`)} x={(-L.ax * w).toFixed(2)} y={(-L.ay * h).toFixed(2)} width={w.toFixed(2)} height={h.toFixed(2)} preserveAspectRatio="none" />
        </g>
      </g>
    </g>
  );
}

/** A real rose (open, half-open or in bud by i), centred on (x, y); about 56 units tall at s = 1. */
const ROSE_SET = [ROSES.open, ROSES.half, ROSES.bud];
export function Rose({ x = 0, y = 0, s = 1, rot = 0, i = 0 }: { x?: number; y?: number; s?: number; rot?: number; i?: number }) {
  const R = ROSE_SET[i % ROSE_SET.length];
  const h = 56, w = (h * R.w) / R.h;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g className="leaf-g" style={{ ['--amp' as string]: '2deg', ['--dur' as string]: '7s', ['--delay' as string]: `${-i}s`, ['--oy' as string]: '90%' }}>
        <g className="unfurl" style={{ ['--g' as string]: '0.6s', ['--oy' as string]: '90%' }}>
          <image href={floraUrl(R.id)} x={(-w / 2).toFixed(1)} y={(-h * 0.6).toFixed(1)} width={w.toFixed(1)} height={h} preserveAspectRatio="none" />
        </g>
      </g>
    </g>
  );
}

/** End mark of a piece, like the square at the end of a magazine article: a single real ivy leaf. */
export function EndMark() {
  return <img className="endmark" src={floraUrl('leaf-1-sm')} alt="" width="62" height="112" loading="lazy" decoding="async" />;
}

export interface VineProps {
  segs: Seg[];
  leaves: LeafSpec[];
  roses?: { t: number; side: 1 | -1; off?: number; s?: number }[];
  viewBox: string;
  className?: string;
  style?: CSSProperties;
  /** Lean toward the pointer (sets --lean on the svg). */
  lean?: boolean;
  /** preserveAspectRatio, e.g. 'xMidYMid slice' to fill a panel of any shape. */
  fit?: string;
  /** 'lg' uses the full-size leaf photos, for vines shown large. */
  size?: 'sm' | 'lg';
  children?: ReactNode;
}

export function Vine({ segs, leaves, roses = [], viewBox, className = '', style, lean = false, fit, size = 'sm', children }: VineProps) {
  const ref = useRef<SVGSVGElement>(null);
  useLive(ref);
  useLean(ref, lean);
  return (
    <svg ref={ref} className={`ivy ivy--real ivy-grow ${className}`} viewBox={viewBox} preserveAspectRatio={fit} aria-hidden="true" focusable="false" style={style}>
      <g className="stem-g">
        <path className="stem" d={pathOf(segs)} />
        <path className="stem stem--hi" d={pathOf(segs)} />
      </g>
      <g className="lean">
        {leaves.map((l, i) => {
          const p = pointOn(segs, l.t);
          // A leaf at rotate(a + 90) points along the stem; side × spread swings it off to one side.
          const rot = p.a + 90 + l.side * (l.spread ?? 62);
          return <IvyLeaf key={i} i={i} x={p.x} y={p.y} rot={rot} s={l.s ?? 1} flip={l.side < 0} size={size} />;
        })}
        {roses.map((r, i) => {
          const p = pointOn(segs, r.t);
          const rad = ((p.a + 90 * r.side) * Math.PI) / 180;
          const off = r.off ?? 16;
          return <Rose key={`r${i}`} i={i} x={p.x + Math.cos(rad) * off} y={p.y + Math.sin(rad) * off} s={r.s ?? 1} />;
        })}
      </g>
      {children}
    </svg>
  );
}

/** Adds .is-grown on first view and toggles .is-live while on screen, so nothing animates off screen. */
export function useLive(ref: RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle('is-live', e.isIntersecting);
        if (e.isIntersecting) el.classList.add('is-grown');
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/** Leaves lean a few degrees toward a fine pointer. Transform only, throttled to animation frames. */
function useLean(ref: RefObject<SVGSVGElement | null>, on: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const move = (ev: PointerEvent) => {
      if (raf || !el.classList.contains('is-live')) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const dx = (ev.clientX - (r.left + r.width / 2)) / window.innerWidth;
        el.style.setProperty('--lean', `${Math.max(-1, Math.min(1, dx)) * 5}deg`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [ref, on]);
}

/** Ornamental section divider: a small ivy sprig between two soft-gold hairlines. */
export function Fleuron({ className = '' }: { className?: string }) {
  const segs: Seg[] = [[0, 30, 30, 18, 60, 42, 96, 30]];
  return (
    <div className={`fleuron ${className}`} aria-hidden="true">
      <span className="fleuron__line" />
      <Vine
        segs={segs}
        leaves={[{ t: 0.15, side: -1, s: 0.78 }, { t: 0.45, side: 1, s: 0.85 }, { t: 0.8, side: -1, s: 0.75 }]}
        viewBox="-12 0 120 56"
        className="fleuron__art"
      />
      <span className="fleuron__line fleuron__line--r" />
    </div>
  );
}
