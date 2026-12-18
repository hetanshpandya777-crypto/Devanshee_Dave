import { useEffect, useRef, useState } from 'react';
import type { Item } from './types';

/** "The clippings": a 3D fan of newspaper clippings (CSS 3D). Drag, scroll the wheel over it, or use the arrow buttons;
    the front clipping lifts, and clicking it opens its article. The list below remains the keyboard and screen-reader path. */
export default function ClippingsFan({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n); // functional update: safe inside a once-only effect

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let x0 = 0, dragging = false, moved = 0, wheelT = 0;
    const down = (e: PointerEvent) => { dragging = true; moved = 0; x0 = e.clientX; };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 60) { go(dx < 0 ? 1 : -1); x0 = e.clientX; moved++; }
    };
    const up = () => { dragging = false; };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) && !e.shiftKey) return; // vertical scroll keeps scrolling the page
      e.preventDefault();
      const now = performance.now();
      if (now - wheelT > 180) { go((e.deltaX || e.deltaY) > 0 ? 1 : -1); wheelT = now; }
    };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up);
    el.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('click', click, true);
    return () => { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); el.removeEventListener('wheel', wheel); el.removeEventListener('click', click, true); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  return (
    <div className="fan-wrap" aria-hidden="true">
      <div ref={stage} className="fan">
        {items.map((it, k) => {
          let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
          const vis = Math.abs(d) <= 4;
          return (
            <a key={it.id} href={it.href} tabIndex={-1} className="fan__clip" data-front={d === 0}
              style={{ ['--d' as string]: d, ['--ad' as string]: Math.abs(d), opacity: vis ? 1 : 0, pointerEvents: vis ? 'auto' : 'none' }}>
              <span className="clipping__outlet">{it.kind === 'written-for' ? `Written for ${it.outlet}` : it.outlet}</span>
              <span className="clipping__title">{it.title}</span>
              {it.quote && <span className="clipping__quote">“{it.quote}”</span>}
              <span className="clipping__meta">{[it.format, it.date].filter(Boolean).join(', ')}</span>
            </a>
          );
        })}
      </div>
      <div className="fan__ctrl">
        <button type="button" tabIndex={-1} onClick={() => go(-1)}><span className="arrow-back">←</span></button>
        <span className="kicker">{i + 1} of {n}</span>
        <button type="button" tabIndex={-1} onClick={() => go(1)}><span className="arrow">→</span></button>
      </div>
    </div>
  );
}
