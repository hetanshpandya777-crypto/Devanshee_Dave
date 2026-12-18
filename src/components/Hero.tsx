import { hero, nav, person, topics, ui } from '../content/site';
import { FEATURE_SLUG, pieceBySlug, pieces } from '../content/work';
import { openReader } from '../lib/hooks';
import { Vine, type Seg } from './flora/Flora';
import { MagneticLink } from './ui/MagneticButton';

// An engraved sprig either side of the nameplate, like the ornaments on an old masthead.
const sprig: Seg[] = [
  [100, 60, 80, 40, 50, 70, 20, 50],
  [20, 50, 10, 44, 4, 36, 0, 30],
];
const sprigLeaves = [0.1, 0.25, 0.42, 0.6, 0.78, 0.92].map((t, i) => ({ t, side: (i % 2 ? 1 : -1) as 1 | -1, s: 0.62 - t * 0.12 }));

const today = () => new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

const publications = ['The Financial Express', 'FiDi Times', 'Trade Treasury Payments', 'Medium', 'GJM & Co.', 'ZR Consultants'];

export function Hero() {
  const lead = pieceBySlug(FEATURE_SLUG)!;
  return (
    <section id="cover" className="front" data-accent="ink" aria-labelledby="cover-title" tabIndex={-1}>
      <div className="wrap">
        <div className="nameplate">
          <div className="ear">
            <p className="kicker">Today’s beats</p>
            <p className="mt-1">Personal finance, markets, fintech and trade</p>
          </div>
          <h1 id="cover-title" className="nameplate__name">
            <span className="relative inline-block">
              <Vine segs={sprig} leaves={sprigLeaves} viewBox="-10 0 120 100" className="nameplate__sprig nameplate__sprig--l" lean />
              {person.name}
              <Vine segs={sprig} leaves={sprigLeaves} viewBox="-10 0 120 100" className="nameplate__sprig nameplate__sprig--r" lean />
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
          <span className="motto">{person.role}</span>
          <span>{person.location} edition</span>
        </div>

        <p className="lead-head mt-6 md:mt-8">
          <span className="block">{hero.headline[0]}</span>
          <span className="block"><span className="lead-band">{hero.headline[1]}</span></span>
        </p>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 border-b border-ink pb-6 lg:grid-cols-12">
          <p className="fade-in text-[clamp(1.25rem,1.05rem+0.7vw,1.65rem)] leading-snug italic lg:col-span-8" style={{ ['--i' as string]: 2 }}>
            {hero.intro}
          </p>
          <div className="fade-in flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end" style={{ ['--i' as string]: 3 }}>
            <MagneticLink href="#work" className="btn btn-solid" cursor="Read">
              {ui.exploreWork} <span className="arrow" aria-hidden="true">→</span>
            </MagneticLink>
            <MagneticLink href="#contact" className="btn btn-line" cursor="Write">
              {ui.letsTalk}
            </MagneticLink>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-y-10 py-8 lg:grid-cols-12">
          <article className="lg:col-span-4 lg:pr-8" aria-labelledby="lead-title">
            <p className="kicker">The lead story</p>
            <h2 id="lead-title" className="mt-3 text-[clamp(1.6rem,1.25rem+1.2vw,2.3rem)] leading-[1.08]">{lead.title}</h2>
            <p className="mt-3 text-grey italic">{lead.format}, a portfolio sample</p>
            <p className="story mt-4">{lead.summary}</p>
            <button type="button" className="btn btn-line mt-6" data-cursor="Read" onClick={() => openReader(lead.slug)}>
              Read the story <span className="arrow" aria-hidden="true">→</span>
            </button>
          </article>

          <aside className="lg:col-span-4 lg:border-l lg:border-ink lg:px-8" aria-labelledby="inside-title">
            <div className="box">
              <h2 id="inside-title" className="box__head kicker">In her words</h2>
              <ul>
                {hero.coverLines.map((c) => (
                  <li key={c.slug}>
                    <button type="button" className="coverline" data-cursor="Read" onClick={() => openReader(c.slug)}>
                      <span className="coverline__q">“{c.quote}”</span>
                      <span className="coverline__go" aria-hidden="true">→</span>
                      <span className="coverline__on">{c.on}<span className="sr-only">: open the piece</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <nav className="lg:col-span-4 lg:border-l lg:border-ink lg:pl-8" aria-labelledby="edition-title">
            <h2 id="edition-title" className="kicker border-b border-ink pb-2">In this edition</h2>
            <ul>
              {nav.slice(1).map((n) => (
                <li key={n.id} data-accent={n.accent}>
                  <a href={`#${n.id}`} className="group flex items-center gap-3 border-b border-hair py-2.5 no-underline">
                    <span className="h-3.5 w-6 flex-none bg-[var(--accent)]" aria-hidden="true" />
                    <span className="text-[1.15rem] font-medium tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pubstrip">
          <p className="kicker w-full text-center">Published in and written for</p>
          {publications.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>

        <dl className="figures mt-8">
          <div className="figure"><dt className="sr-only">Years covering markets</dt><dd className="figure__n">7.5+</dd><dd className="label mt-1">years covering markets, the economy and investments</dd></div>
          <div className="figure"><dt className="sr-only">Pieces in the archive</dt><dd className="figure__n">{pieces.length}</dd><dd className="label mt-1">pieces in the archive below</dd></div>
          <div className="figure"><dt className="sr-only">Beats</dt><dd className="figure__n">{topics.length}</dd><dd className="label mt-1">beats, from personal finance to trade</dd></div>
          <div className="figure"><dt className="sr-only">Formats</dt><dd className="figure__n">7</dd><dd className="label mt-1">formats, from long reads to carousels</dd></div>
        </dl>
      </div>
    </section>
  );
}
