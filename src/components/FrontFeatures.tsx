import { useState } from 'react';
import { about, approach, faq, interview, letters, offerings } from '../content/site';
import { pieces, pieceBySlug } from '../content/work';
import { asset, openReader, pageHref } from '../lib/hooks';

/** Simple engraved line icons for the offerings. */
function Icon({ name }: { name: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg className="offer__icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {name === 'nib' && (<g {...common}><path d="M32 6 L46 30 L32 58 L18 30 Z" /><path d="M32 58 L32 36" /><circle cx="32" cy="32" r="3.5" /><path d="M24 20 H40" /></g>)}
      {name === 'reel' && (<g {...common}><circle cx="32" cy="32" r="24" /><circle cx="32" cy="32" r="4" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={32 + Math.cos((a * Math.PI) / 180) * 13} cy={32 + Math.sin((a * Math.PI) / 180) * 13} r="5.5" />)}</g>)}
      {name === 'letter' && (<g {...common}><rect x="8" y="16" width="48" height="34" /><path d="M8 16 L32 36 L56 16" /><path d="M8 50 L26 32 M56 50 L38 32" /></g>)}
    </svg>
  );
}

/** A wire-service ticker of her most recent published headlines. Pauses on hover/focus; still under reduced motion. */
export function Ticker() {
  const items = pieces.filter((p) => p.kind === 'published' && p.date && /2026/.test(p.date));
  const row = (hidden: boolean) => (
    <ul className="ticker__row" aria-hidden={hidden || undefined}>
      {items.map((p) => (
        <li key={p.slug}>
          <span className="kicker">{p.outlet}</span> {p.title} <span className="ticker__dot" aria-hidden="true">◆</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker" role="region" aria-label="Latest wires: her most recent published headlines">
      <span className="ticker__label">Latest wires</span>
      <div className="ticker__viewport" tabIndex={0}>
        <div className="ticker__track">{row(false)}{row(true)}</div>
      </div>
    </div>
  );
}

export function FrontFeatures() {
  const clippings = ['eib-bbva-defence', 'armenia-iranian-gas', 'ai-financial-compliance'].map((s) => pieceBySlug(s)!);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      {/* The editorial offerings */}
      <section className="mt-14" aria-labelledby="offer-title" data-accent="oxblood">
        <div className="text-center">
          <p className="kicker">Services, in newspaper terms</p>
          <h2 id="offer-title" className="sec-title mt-2">The editorial <em>offerings</em></h2>
        </div>
        <ul className="offers mt-8">
          {offerings.map((o) => {
            const n = pieces.filter((p) => (o.formats as readonly string[]).includes(p.format)).length;
            const ex = pieceBySlug(o.example)!;
            return (
              <li key={o.name} className="offer">
                <p className="offer__head kicker">{n} {n === 1 ? 'piece' : 'pieces'} on file</p>
                <Icon name={o.icon} />
                <h3 className="offer__name">{o.name}</h3>
                <p className="offer__line">{o.line}</p>
                <button type="button" className="btn btn-line mt-auto" onClick={() => openReader(ex.slug)}>
                  Read a sample <span className="arrow" aria-hidden="true">→</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Recent clippings: a dark band */}
      <section className="clips-band on-dark mt-14" aria-labelledby="recent-title">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-paper/30 pb-4">
          <h2 id="recent-title" className="text-[clamp(1.8rem,1.3rem+2vw,3rem)] font-extrabold tracking-[-0.04em]">Recent <em>clippings</em></h2>
          <a href={pageHref('archive')} className="kicker link-draw">The full archive <span className="arrow" aria-hidden="true">→</span></a>
        </div>
        <ul className="clips-band__list">
          {clippings.map((p) => (
            <li key={p.slug}>
              <p className="kicker opacity-80">{p.outlet}</p>
              <p className="kicker mt-1 opacity-60">{p.date}</p>
              <h3 className="mt-3 text-[1.3rem] leading-snug font-bold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-3 text-[0.975rem] opacity-85">{p.summary}</p>
              <button type="button" className="kicker link-draw mt-4 inline-flex gap-2" onClick={() => openReader(p.slug)}>
                Read the clipping <span className="arrow" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* The interview */}
      <section className="interview mt-14" aria-labelledby="interview-title" data-accent="olive">
        <h2 id="interview-title" className="interview__title">Meet the writer</h2>
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 md:grid-cols-12">
          <figure className="md:col-span-4">
            <picture className="photo">
              <source type="image/avif" srcSet={`${asset('img/portrait-320.avif')} 320w, ${asset('img/portrait-384.avif')} 384w`} sizes="(min-width: 768px) 20rem, 90vw" />
              <source type="image/webp" srcSet={`${asset('img/portrait-320.webp')} 320w, ${asset('img/portrait-384.webp')} 384w`} sizes="(min-width: 768px) 20rem, 90vw" />
              <img src={asset('img/portrait-384.jpg')} width={384} height={480} alt={about.portraitAlt} loading="lazy" decoding="async" />
            </picture>
            <figcaption className="interview__tag">
              <span className="block font-[family-name:var(--font-black)] text-[1.9rem] leading-tight">Devanshee Dave</span>
              <span className="kicker">Financial writer and editor</span>
            </figcaption>
          </figure>
          <div className="md:col-span-8">
            <p className="kicker">Exclusive interview*</p>
            <dl className="mt-4 space-y-5">
              {interview.map((x) => (
                <div key={x.q}>
                  <dt className="font-bold">Q. {x.q}</dt>
                  <dd className="mt-1">{x.a}</dd>
                </div>
              ))}
            </dl>
            <p className="label mt-6 italic">*Answers assembled from her own author pages and profiles. She was busy writing.</p>
            <a href={pageHref('profile')} className="btn btn-line mt-6">Read the full profile <span className="arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      {/* The method in brief */}
      <section className="mt-14" aria-labelledby="brief-method" data-accent="ochre">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-4 border-ink pb-3">
          <h2 id="brief-method" className="text-[clamp(1.8rem,1.3rem+2vw,3rem)] font-extrabold tracking-[-0.04em]">The <em className="method-em">methodology</em></h2>
          <a href={pageHref('method')} className="kicker link-draw">How a piece gets made <span className="arrow" aria-hidden="true">→</span></a>
        </div>
        <ol className="steps">
          {approach.map((s) => (
            <li key={s.name} className="step">
              <span className="step__name">{s.name}</span>
              <span className="step__line">{(s.text.match(/^[^.?]+[.?]/) ?? [s.text])[0]}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Common inquiries + letters */}
      <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12" aria-labelledby="faq-title">
        <div className="lg:col-span-8" data-accent="teal">
          <h2 id="faq-title" className="border-b-4 border-ink pb-3 text-[clamp(1.8rem,1.3rem+2vw,3rem)] font-extrabold tracking-[-0.04em]">Common <em>inquiries</em></h2>
          <ul>
            {faq.map((f, i) => (
              <li key={f.q} className="border-b border-hair">
                <h3>
                  <button type="button" className="faq__q" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}
                    <span className={`faq__sign ${open === i ? 'is-open' : ''}`} aria-hidden="true">+</span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className="faq__a" hidden={open !== i}>{f.a}</div>
              </li>
            ))}
          </ul>
        </div>
        <aside className="ad ad--double lg:col-span-4 self-start" data-accent="vermilion" aria-labelledby="letters-title">
          <p id="letters-title" className="ad__head">{letters.head}</p>
          <p className="text-center text-[1.15rem] italic">{letters.body}</p>
          <div className="mt-5 text-center">
            <a href={pageHref('classifieds')} className="btn btn-solid">Write in <span className="arrow" aria-hidden="true">→</span></a>
          </div>
        </aside>
      </section>
    </>
  );
}
