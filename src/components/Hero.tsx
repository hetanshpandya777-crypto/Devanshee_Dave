import { hero, humour, nav, person, topics, ui } from '../content/site';
import { FEATURE_SLUG, pieceBySlug, pieces } from '../content/work';
import { asset, openReader, pageHref } from '../lib/hooks';
import { Vine, type Seg } from './flora/Flora';
import { MagneticLink } from './ui/MagneticButton';
import { FrontFeatures, Ticker } from './FrontFeatures';

// An engraved sprig either side of the nameplate, sitting above the line like the ornaments on an old masthead.
const sprig: Seg[] = [
  [100, 70, 80, 50, 50, 80, 20, 58],
  [20, 58, 10, 52, 4, 44, 0, 38],
];
const sprigLeaves = [0.1, 0.25, 0.42, 0.6, 0.78, 0.92].map((t, i) => ({ t, side: (i % 2 ? 1 : -1) as 1 | -1, s: 0.62 - t * 0.12 }));

const today = () => new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** The real marks of the publications and firms she has written for (self-hosted copies of their own logo files). */
const logos = [
  { name: 'The Financial Express', src: 'img/logos/financial-express.svg', w: 200, h: 23, rem: 1.6 },
  { name: 'FiDi Times', src: 'img/logos/fidi-times.webp', w: 400, h: 108, rem: 1.9 },
  { name: 'Trade Treasury Payments', src: 'img/logos/trade-treasury-payments.webp', w: 300, h: 110, rem: 2.5 },
  { name: 'Medium', src: 'img/logos/medium.svg', w: 160, h: 26, rem: 1.35 },
  { name: 'GJM & Co.', src: 'img/logos/gjm.svg', w: 90, h: 70, rem: 2.3 },
  { name: 'ZR Consultants', src: 'img/logos/zr-consultants.webp', w: 600, h: 111, rem: 1.9 },
];

export function Hero() {
  const lead = pieceBySlug(FEATURE_SLUG)!;
  return (
    <section id="cover" className="front" data-accent="ink" aria-labelledby="cover-title">
      <div className="wrap">
        <div className="nameplate">
          <div className="ear">
            <p className="kicker">Today’s beats</p>
            <p className="mt-1">Personal finance, markets, fintech and trade</p>
          </div>
          <h1 id="cover-title" className="nameplate__name">
            <span className="nameplate__inner">
              <Vine segs={sprig} leaves={sprigLeaves} viewBox="-10 0 120 100" className="nameplate__sprig nameplate__sprig--l" />
              {person.name}
              <Vine segs={sprig} leaves={sprigLeaves} viewBox="-10 0 120 100" className="nameplate__sprig nameplate__sprig--r" />
            </span>
            <span className="sr-only">, {person.role.toLowerCase()}</span>
          </h1>
          <div className="ear text-right">
            <p className="kicker">Writing since</p>
            <p className="ear__big">2017</p>
            <p>Earliest post on Medium</p>
          </div>
        </div>

        <div className="dateline">
          <span>{today()}</span>
          <span className="motto">{humour.forecast}</span>
          <span>{humour.price}</span>
        </div>

        <p className="lead-head mt-6 md:mt-8">
          <span className="block">{hero.headline[0]}</span>
          <span className="block"><span className="lead-band">{hero.headline[1]}</span></span>
        </p>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 border-b border-ink pb-6 lg:grid-cols-12">
          <p className="fade-in italic text-[clamp(1.25rem,1.05rem+0.7vw,1.65rem)] leading-snug lg:col-span-8" style={{ ['--i' as string]: 2 }}>
            {hero.intro}
          </p>
          <div className="fade-in flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end" style={{ ['--i' as string]: 3 }}>
            <MagneticLink href={pageHref('archive')} className="btn btn-solid">
              {ui.exploreWork} <span className="arrow" aria-hidden="true">→</span>
            </MagneticLink>
            <MagneticLink href={pageHref('classifieds')} className="btn btn-line">
              {ui.letsTalk}
            </MagneticLink>
          </div>
        </div>

        <Ticker />

        <div className="grid grid-cols-1 gap-y-10 py-8 lg:grid-cols-12">
          <article className="lg:col-span-4 lg:pr-8" aria-labelledby="lead-title">
            <p className="kicker">The lead story</p>
            <h2 id="lead-title" className="mt-3 text-[clamp(1.4rem,1.15rem+0.9vw,1.9rem)] leading-[1.15]">{lead.title}</h2>
            <p className="mt-3 italic text-grey">{lead.format}, a portfolio sample</p>
            <p className="mt-4">{lead.summary}</p>
            <button type="button" className="btn btn-line mt-6" onClick={() => openReader(lead.slug)}>
              Read the story <span className="arrow" aria-hidden="true">→</span>
            </button>
          </article>

          <aside className="lg:col-span-4 lg:border-l lg:border-ink lg:px-8" aria-labelledby="inside-title">
            <div className="box">
              <h2 id="inside-title" className="box__head kicker">In her words</h2>
              <ul>
                {hero.coverLines.map((c) => (
                  <li key={c.slug}>
                    <button type="button" className="coverline" onClick={() => openReader(c.slug)}>
                      <span className="coverline__q">“{c.quote}”</span>
                      <span className="coverline__go" aria-hidden="true"><span className="arrow">→</span></span>
                      <span className="coverline__on">{c.on}<span className="sr-only">: open the piece</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-4 lg:border-l lg:border-ink lg:pl-8">
            <p className="kicker border-b border-ink pb-2">Stop press</p>
            <p className="mt-4 text-[1.15rem] leading-snug italic">{humour.correction}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink pt-4">
              <div><dt className="label">Years on the beat</dt><dd className="figure__n">7.5+</dd></div>
              <div><dt className="label">In the archive</dt><dd className="figure__n">{pieces.length}</dd></div>
              <div><dt className="label">Beats</dt><dd className="figure__n">{topics.length}</dd></div>
              <div><dt className="label">Formats</dt><dd className="figure__n">7</dd></div>
            </dl>
          </div>
        </div>

        <div className="logostrip">
          <p className="kicker w-full text-center">Published in and written for</p>
          <ul className="logostrip__list">
            {logos.map((l) => (
              <li key={l.name}>
                <img src={asset(l.src)} alt={l.name} width={l.w} height={l.h} style={{ height: `${l.rem}rem` }} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>

        <FrontFeatures />

        <nav className="mt-14" aria-labelledby="edition-title">
          <h2 id="edition-title" className="sec-head">
            <span className="sec-head__tab"><span className="sec-head__swatch" aria-hidden="true" />Inside this edition</span>
          </h2>
          <ul className="overview">
            {nav.slice(1).map((n) => (
              <li key={n.id} data-accent={n.accent}>
                <a href={pageHref(n.path)} className="overview__card">
                  <span className="overview__name">{n.label}</span>
                  <span className="overview__teaser">{n.teaser}</span>
                  <span className="kicker overview__go">Turn to the page <span className="arrow" aria-hidden="true">→</span></span>
                </a>
              </li>
            ))}
            <li data-accent="ink">
              <a href={pageHref('classifieds')} className="overview__card overview__card--ad">
                <span className="kicker">Advertisement</span>
                <span className="overview__name">This space is available for your story.</span>
                <span className="kicker overview__go">Enquire within <span className="arrow" aria-hidden="true">→</span></span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
