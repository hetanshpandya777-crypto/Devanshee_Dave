import { useCallback, useEffect, useRef, useState } from 'react';

export interface Term { term: string; pos: string; def: string; href: string; title: string; source: string }

/** The plain-words glossary: a card file of finance jargon, each card carrying her own explanation, quoted from the piece
    it appears in, with a link to read the whole thing. Flip with the arrows, the term index, the keyboard or a swipe.
    Cards turn over the top of the file like a desk card index; under reduced motion they simply change. */
export default function Glossary({ terms }: { terms: Term[] }) {
  const [cur, setCur] = useState(0);
  const n = terms.length;
  const go = useCallback((i: number) => setCur(((i % n) + n) % n), [n]);
  const drag = useRef<{ y: number; x: number } | null>(null);
  const file = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = file.current;
    if (!el) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(cur - 1); }
    };
    el.addEventListener('keydown', key);
    return () => el.removeEventListener('keydown', key);
  }, [cur, go]);

  const t = terms[cur];
  return (
    <div className="gloss">
      <ul className="gloss__index" aria-label="Terms">
        {terms.map((x, i) => (
          <li key={x.term}><button type="button" className="gloss__tab" aria-pressed={i === cur} onClick={() => go(i)}>{x.term}</button></li>
        ))}
      </ul>

      <div className="gloss__file" ref={file} tabIndex={0} aria-roledescription="card file" aria-label={`Glossary card ${cur + 1} of ${n}: ${t.term}. Use the arrow keys to flip.`}
        onPointerDown={(e) => { drag.current = { y: e.clientY, x: e.clientX }; }}
        onPointerUp={(e) => {
          const d = drag.current; drag.current = null;
          if (!d) return;
          const dy = e.clientY - d.y, dx = e.clientX - d.x;
          if (Math.max(Math.abs(dx), Math.abs(dy)) > 36) go(cur + ((Math.abs(dy) > Math.abs(dx) ? dy : -dx) > 0 ? -1 : 1));
        }}>
        <div className="gloss__deck">
          {terms.map((x, i) => {
            const d = (i - cur + n) % n; // 0 = the card in front; larger = further back in the file
            const back = d > n / 2;      // the card just flipped over sits at the back, face down
            return (
              <article key={x.term} className="gloss__card" data-d={back ? 'gone' : Math.min(d, 4)} aria-hidden={d !== 0} inert={d !== 0}>
                <p className="gloss__tabtop" aria-hidden="true">{x.term.charAt(0)}</p>
                <h3 className="gloss__term">{x.term} <span className="gloss__pos">{x.pos}</span></h3>
                <blockquote className="gloss__def"><p>{x.def}</p></blockquote>
                <p className="gloss__src">From <a href={x.href} className="link-under">{x.title}</a>, {x.source}</p>
              </article>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{t.term}: {t.def}</p>
      </div>

      <div className="gloss__ctrl">
        <button type="button" className="btn btn-line" onClick={() => go(cur - 1)}><span className="arrow-back" aria-hidden="true">←</span> Previous</button>
        <span className="gloss__count" aria-hidden="true">{cur + 1} / {n}</span>
        <button type="button" className="btn btn-solid" onClick={() => go(cur + 1)}>Next term <span className="arrow" aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}
