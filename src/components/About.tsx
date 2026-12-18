import { useRef, useState } from 'react';
import { about } from '../content/site';
import { asset, finePointer } from '../lib/hooks';
import { SectionHead } from './ui/SectionHead';
import { Reveal } from './ui/Reveal';

/** Turns [text](url) in a paragraph into an inline source link that opens in a new tab. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noopener" className="link-under">
        {m[1]}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      part
    );
  });
}

/** Her portrait printed as a halftone; a colour lens follows the pointer, and a tap shows it in full colour. */
function HalftonePortrait() {
  const ref = useRef<HTMLButtonElement>(null);
  const [lens, setLens] = useState<'off' | 'on' | 'full'>('off');
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !finePointer()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <figure>
      <button
        ref={ref}
        type="button"
        className="halftone"
        data-lens={lens}
        aria-pressed={lens === 'full'}
        aria-label={`${about.portraitAlt}. Printed as a halftone; press to see the photograph in colour.`}
        onPointerEnter={() => finePointer() && lens !== 'full' && setLens('on')}
        onPointerLeave={() => lens === 'on' && setLens('off')}
        onPointerMove={move}
        onClick={() => setLens((l) => (l === 'full' ? 'off' : 'full'))}
        data-cursor="Colour"
      >
        <img src={asset('img/portrait-halftone.png')} width={768} height={960} alt="" loading="lazy" decoding="async" />
        <img className="halftone__colour" src={asset('img/portrait-colour.webp')} width={768} height={960} alt="" loading="lazy" decoding="async" />
      </button>
      <figcaption className="caption">
        Devanshee Dave. <span className="italic">Move over the photograph, or tap it, to see it in colour.</span>
      </figcaption>
    </figure>
  );
}

export function About() {
  return (
    <section id="about" className="section" data-accent="olive" aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="about" dek="Meet the writer" />
        <h2 id="about-title" className="sec-title mt-6">
          Good, strong <em>words</em>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 lg:col-span-4">
            <HalftonePortrait />
          </div>
          <div className="md:col-span-7 lg:col-span-8">
            <Reveal>
              <blockquote>
                <p className="pull">
                  <span className="q">“</span>
                  {about.statement}
                  <span className="q">”</span>
                </p>
                <footer className="label mt-3">{about.statementSource}</footer>
              </blockquote>
            </Reveal>
            <div className="story columns-2 dropcap mt-8">
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i ? 'mt-4' : ''}>{withLinks(p)}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
