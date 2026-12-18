import { useEffect, useRef } from 'react';

/** Small follower with contextual labels ("Read", "Explore"), only for fine pointers.
    Native focus and hover states stay as they are; this only adds a hint. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const label = el.querySelector<HTMLSpanElement>('.cursor__label')!;
    const tick = () => {
      cx += (x - cx) * (still ? 1 : 0.22);
      cy += (y - cy) * (still ? 1 : 0.22);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      el.dataset.hidden = 'false';
      const t = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');
      const text = t?.dataset.cursor;
      if (text) { el.dataset.label = text; label.textContent = text; } else delete el.dataset.label;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => { el.dataset.hidden = 'true'; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="cursor" data-hidden="true" aria-hidden="true">
      <span className="cursor__dot" />
      <span className="cursor__label" />
    </div>
  );
}
