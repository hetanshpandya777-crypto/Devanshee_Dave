import { useEffect, useRef } from 'react';
import { approach, contact, formatsLine, humour, journey, nav, person, profiles, ui } from '../content/site';
import { useCopy } from '../lib/hooks';
import { LEAF, VEINS } from './flora/Flora';
import { MagneticLink } from './ui/MagneticButton';
import { Reveal } from './ui/Reveal';
import { SectionHead } from './ui/SectionHead';

const ext = { target: '_blank', rel: 'noopener' } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** A leaf hanging from a stem (base at the top). */
function HangingLeaf({ className = '' }: { className?: string }) {
  return (
    <svg className={`ivy ${className}`} viewBox="-20 -2 40 50" aria-hidden="true" focusable="false">
      <g transform="rotate(180)">
        <path className="leaf" d={LEAF} />
        <path className="vein" d={VEINS} />
      </g>
    </svg>
  );
}

/** The Method: five steps hanging from one engraved ivy stem (horizontal on desktop, vertical on phones). */
export function Approach() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>('.stage-item');
    if (!items) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')), { rootMargin: '0px 0px -15% 0px' });
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);
  return (
    <section id="approach" className="section" data-accent="ochre" aria-labelledby="approach-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="approach" dek="How a piece gets made" />
        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <h2 id="approach-title" className="sec-title lg:col-span-7">From brief to <em>byline</em></h2>
          <p className="text-grey italic lg:col-span-5">The same five steps whether it ends up as a long read, a short reel or a thread.</p>
        </div>
        <div className="method mt-14 lg:mt-20">
          <svg className="method__stem ivy" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className="stem" d="M0 12 C125 2 250 22 375 12 S625 2 750 12 S1000 22 1000 12" />
          </svg>
          <ol ref={list} className="method__list">
            {approach.map((s, i) => (
              <li key={s.name} className="stage-item method__step" style={{ transitionDelay: `${i * 90}ms` }}>
                <HangingLeaf className="method__leaf" />
                <h3 className="method__name">{s.name}</h3>
                <p className="story mt-4">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The Record: an editorial timeline along an engraved ivy stem; a leaf marks each year. */
export function Timeline() {
  return (
    <section id="journey" className="section" data-accent="teal" aria-labelledby="journey-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="journey" dek="For the record" />
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 id="journey-title" className="sec-title lg:col-span-5">Where the words <em>appeared</em></h2>
          <ol className="vine-line lg:col-span-7">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.year} delay={i * 0.05} className="journey-item grid gap-x-8 gap-y-2 border-b border-hair pb-8 pl-10 mb-8 last:mb-0 last:border-b-0 sm:grid-cols-[12.5rem_1fr]">
                <svg className="journey-bud ivy" viewBox="-20 -48 40 50" aria-hidden="true" focusable="false">
                  <g transform="rotate(-70)">
                    <path className="leaf" d={LEAF} />
                    <path className="vein" d={VEINS} />
                  </g>
                </svg>
                <p className="year">{j.year}</p>
                <div>
                  <h3 className="text-item leading-snug">
                    {j.url ? <a href={j.url} {...ext} className="link-draw">{j.title}<NewTab /></a> : j.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-grey">{j.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Classifieds: the back page. One "Wanted" notice and two small ads. */
export function Contact() {
  const { status, copy } = useCopy(person.email);
  return (
    <section id="contact" className="section" data-accent="vermilion" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="contact" dek="Notices and commissions" />
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="ad ad--double lg:col-span-8">
            <p className="ad__head">Wanted</p>
            <h2 id="contact-title" className="wanted">
              {contact.heading[0]} <em>{contact.heading[1]}</em>
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-center text-[1.15rem] italic">{contact.text}</p>
            <div className="mt-8 flex flex-col items-center gap-5">
              <a href={`mailto:${person.email}`} className="contact__email link-draw">{person.email}</a>
              <div className="flex flex-wrap justify-center gap-3">
                <MagneticLink href={`mailto:${person.email}`} className="btn btn-solid">
                  Email me <span className="arrow" aria-hidden="true">→</span>
                </MagneticLink>
                <button type="button" className="btn btn-line" onClick={copy}>{status === 'copied' ? ui.copied : ui.copyEmail}</button>
              </div>
              <p role="status" className="min-h-[1.5em] text-small text-grey">
                {status === 'copied' ? `${person.email} is on your clipboard.` : status === 'failed' ? ui.copyFailed : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="ad">
              <p className="ad__head">Available for</p>
              <p className="story text-[1.05rem]">{formatsLine}</p>
            </div>
            <div className="ad">
              <p className="ad__head">Find her elsewhere</p>
              <ul className="flex flex-col items-center">
                {profiles.map((p) => (
                  <li key={p.url}>
                    <a href={p.url} {...ext} className="link-draw tap text-[1.25rem] font-medium">
                      {p.label} <span className="arrow-ne" aria-hidden="true">↗</span>
                      <NewTab />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Colophon: how the paper was made. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark pt-14 pb-10">
      <div className="wrap">
        <p className="text-center font-[family-name:var(--font-black)] text-[clamp(2.6rem,1.5rem+5vw,6rem)] leading-none">{person.name}</p>
        <p className="mt-3 text-center italic opacity-80">Plain words for complicated money.</p>
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-paper/30 pt-8 md:grid-cols-12">
          <nav aria-label="Footer" className="md:col-span-8">
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-4">
              {nav.slice(1).map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="link-draw tap text-small">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="flex md:col-span-4 md:justify-end">
            <a href="#cover" className="btn btn-line h-fit">{ui.backToTop} <span className="arrow-up" aria-hidden="true">↑</span></a>
          </div>
        </div>
        <p className="mt-10 text-small opacity-80">
          © {year} {person.name}. Published pieces belong to their publications. Set in Pinyon Script, Montserrat and Newsreader; printed on the web. {humour.colophon}
        </p>
      </div>
    </footer>
  );
}
