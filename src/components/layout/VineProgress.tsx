import { useEffect, useRef, useState } from 'react';
import { pathOf, pointOn, IvyLeaf, type Seg } from '../flora/Flora';

/** The folio progress indicator: a vine in the left margin that grows as you read (desktop only).
    Revealed with an outer translate and an inner counter-translate, so it animates transform only. */
function build(h: number) {
  const segs: Seg[] = [];
  const step = 130;
  let y = 0;
  let flip = 1;
  while (y < h) {
    const y1 = Math.min(y + step, h);
    segs.push([16, y, 16 + 10 * flip, y + step * 0.33, 16 - 10 * flip, y + step * 0.66, 16, y1]);
    y = y1;
    flip = -flip;
  }
  const leaves = segs.map((_, i) => ({ t: (i + 0.5) / segs.length, side: (i % 2 ? 1 : -1) as 1 | -1 }));
  return { segs, leaves };
}

function VineArt({ h }: { h: number }) {
  const { segs, leaves } = build(h);
  return (
    <svg className="ivy is-live vine-breeze" viewBox={`0 0 32 ${h}`} preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
      <path className="stem" d={pathOf(segs)} />
      {leaves.map((l, i) => {
        const p = pointOn(segs, l.t);
        return <IvyLeaf key={i} i={i} x={p.x} y={p.y} rot={p.a + 90 + l.side * 70} s={0.5} />;
      })}
    </svg>
  );
}

export function VineProgress() {
  const box = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setH(Math.round(el.clientHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        el.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0));
      });
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => { ro.disconnect(); removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={box} className="vine-progress" aria-hidden="true">
      {h > 0 && (
        <>
          <div className="vine-progress__track"><VineArt h={h} /></div>
          <div className="vine-progress__clip"><div className="vine-progress__inner"><VineArt h={h} /></div></div>
        </>
      )}
    </div>
  );
}
