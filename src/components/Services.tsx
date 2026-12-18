import { useEffect, useRef, useState } from 'react';
import { formatsLine, topics } from '../content/site';
import type { TopicId } from '../content/types';
import { FEATURE_SLUG, pieces } from '../content/work';
import { reducedMotion } from '../lib/hooks';
import { SectionHead } from './ui/SectionHead';

// Counts match the filtered archive index (the lead story sits above it).
const countOf = (id: TopicId) => pieces.filter((p) => p.topic === id && p.slug !== FEATURE_SLUG).length;
const STEP = 360 / topics.length;

/** The Beats: a printing-press drum (CSS 3D) that turns through her six subjects. Choosing one filters the archive. */
export function Services({ onPick }: { onPick: (id: TopicId) => void }) {
  const [i, setI] = useState(0);
  const [turns, setTurns] = useState(0); // keeps the drum turning forward instead of unwinding
  const hold = useRef(false);
  const press = useRef<HTMLDivElement>(null);

  const show = (n: number) => {
    const next = ((n % topics.length) + topics.length) % topics.length;
    let delta = next - i;
    if (delta > topics.length / 2) delta -= topics.length;
    if (delta < -topics.length / 2) delta += topics.length;
    setI(next);
    setTurns((t) => t + delta);
  };

  // Turn on its own while on screen, unless the reader is choosing or prefers stillness.
  useEffect(() => {
    if (reducedMotion()) return;
    let live = false;
    const io = new IntersectionObserver(([e]) => (live = e.isIntersecting));
    if (press.current) io.observe(press.current);
    const t = window.setInterval(() => {
      if (live && !hold.current && document.visibilityState === 'visible') show(i + 1);
    }, 2800);
    return () => {
      io.disconnect();
      window.clearInterval(t);
    };
  });

  return (
    <section id="writes" className="section" data-accent="oxblood" aria-labelledby="writes-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="writes" dek="Six subjects, one job" />
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="writes-title" className="sec-title">
              Six <em>beats</em>
            </h2>
            <p className="mt-5 max-w-[42ch] text-grey italic">{formatsLine}</p>
            <ul className="mt-6 border-t border-ink" aria-label="Subjects" onMouseLeave={() => (hold.current = false)}>
              {topics.map((t, n) => {
                const c = countOf(t.id);
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      className="beat-row"
                      data-on={i === n}
                     
                      onPointerEnter={() => { hold.current = true; show(n); }}
                      onFocus={() => { hold.current = true; show(n); }}
                      onBlur={() => (hold.current = false)}
                      onClick={() => onPick(t.id)}
                    >
                      <span className="beat-row__name">{t.name}</span>
                      <span className="beat-row__count">
                        {c} {c === 1 ? 'piece' : 'pieces'}
                        <span className="sr-only">: show them in The Archive</span>
                      </span>
                      <span className="beat-row__line">{t.line}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="self-start lg:sticky lg:top-24 lg:col-span-7">
            <div ref={press} className="press" onPointerEnter={() => (hold.current = true)} onPointerLeave={() => (hold.current = false)}>
              <div className="drum" aria-hidden="true" style={{ ['--drum' as string]: `${-turns * STEP}deg` }}>
                {topics.map((t, n) => (
                  <div key={t.id} className="drum__face" data-on={i === n} style={{ ['--a' as string]: `${n * STEP}deg` }}>
                    <span className="n">{t.name}</span>
                    <span className="l">{countOf(t.id)} pieces in the archive</span>
                  </div>
                ))}
              </div>
              <div className="press__shade" aria-hidden="true" />
              <div className="press__ctrl">
                <button type="button" aria-label="Turn the press back one beat" onClick={() => { hold.current = true; show(i - 1); }}><span className="arrow-up">↑</span></button>
                <button type="button" aria-label="Turn the press forward one beat" onClick={() => { hold.current = true; show(i + 1); }}><span className="arrow-down">↓</span></button>
              </div>
              <p className="sr-only" aria-live="polite">{topics[i].name}</p>
            </div>
            <p className="caption">The press turns through her beats. Hover a beat, or use the arrows, to stop it; choose one to read its pieces.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
