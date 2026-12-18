import { useEffect, useMemo, useRef, useState } from 'react';
import { topics, ui } from '../../content/site';
import type { Piece, TopicId } from '../../content/types';
import { FEATURE_SLUG, PREVIEW_SLUGS, pieces } from '../../content/work';
import { finePointer, openReader, reducedMotion } from '../../lib/hooks';
import { SectionHead } from '../ui/SectionHead';
import { Excerpt, firstLine } from './Excerpt';

export type Filter = TopicId | 'all';

/** The lead story: a folded sheet that opens (CSS 3D) when it reaches the reader. Opening lines carry a drop cap. */
export function WorkFeature({ piece }: { piece: Piece }) {
  const ref = useRef<HTMLDivElement>(null);
  const [folded, setFolded] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return setFolded(false);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setFolded(false), io.disconnect()), { rootMargin: '0px 0px -25% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="unfold" data-folded={folded}>
      <article className="feature unfold__top grid grid-cols-1 lg:grid-cols-12" aria-labelledby="feature-title">
        <div className="flex flex-col justify-between gap-6 border-b border-ink py-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-10 lg:pr-10">
          <div>
            <p className="kicker text-[var(--accent)]">The lead story · {piece.format}</p>
            <h3 id="feature-title" className="text-title mt-4 leading-[1.05]">{piece.title}</h3>
            <p className="story mt-5">{piece.summary}</p>
          </div>
          <div>
            <button type="button" className="btn btn-solid" data-cursor="Read" onClick={() => openReader(piece.slug)}>
              Read the story <span className="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <div className="py-8 lg:col-span-7 lg:py-10 lg:pl-10">
          <p className="kicker mb-4 text-grey">Opening lines</p>
          <Excerpt paragraphs={piece.excerpt ?? []} className="dropcap story" />
        </div>
      </article>
    </div>
  );
}

/** "In print": three published pieces as cut-out clippings that tilt in 3D under a fine pointer. */
function Clipping({ p, tilt }: { p: Piece; tilt: number }) {
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!finePointer() || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
    e.currentTarget.style.setProperty('--tx', `${-((e.clientY - r.top) / r.height - 0.5) * 12}deg`);
  };
  const reset = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--tx', '0deg');
    e.currentTarget.style.setProperty('--ty', '0deg');
  };
  return (
    <button type="button" className="clipping" style={{ ['--tilt' as string]: `${tilt}deg` }} data-cursor="Read" onPointerMove={onMove} onPointerLeave={reset} onClick={() => openReader(p.slug)}>
      <span className="clipping__outlet">{p.outlet}</span>
      <span className="clipping__title">{p.title}</span>
      {p.quote && <span className="clipping__quote">“{p.quote}”</span>}
      <span className="clipping__meta">{[p.format, p.date].filter(Boolean).join(', ')}</span>
    </button>
  );
}

function WorkPreviews({ items }: { items: Piece[] }) {
  const tilts = [-1.6, 1.1, -0.7];
  return (
    <div>
      <p className="kicker mb-6 border-b border-ink pb-2">Clippings: in print</p>
      <ul className="clip-wrap grid grid-cols-1 gap-x-8 gap-y-8 lg:grid-cols-3">
        {items.map((p, n) => (
          <li key={p.slug}><Clipping p={p} tilt={tilts[n % 3]} /></li>
        ))}
      </ul>
    </div>
  );
}

/** One bibliographic row: title, outlet and date, kind. Opens the reader. */
function WorkRow({ piece, onHover }: { piece: Piece; onHover: (p: Piece | null) => void }) {
  return (
    <li>
      <button
        type="button"
        className="entry"
        data-cursor="Read"
        onClick={() => openReader(piece.slug)}
        onPointerEnter={() => onHover(piece)}
        onPointerLeave={() => onHover(null)}
      >
        <span className="entry__title">
          {piece.title}
          {piece.language && <span className="ml-2 align-middle font-sans text-fine text-olive-muted not-italic">({piece.language})</span>}
        </span>
        <span className="entry__meta">
          <span className="entry__outlet">{piece.kind === 'written-for' ? `Written for ${piece.outlet}` : piece.outlet}</span>
          <span>{[piece.format, piece.date].filter(Boolean).join(', ')}</span>
        </span>
        <span className="entry__go" aria-hidden="true">↗</span>
      </button>
    </li>
  );
}

/** Desktop only: a paper slip that follows the pointer and shows the piece's first line. */
function FirstLinePreview({ piece }: { piece: Piece | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState<Piece | null>(null);
  useEffect(() => {
    if (piece) setLast(piece);
  }, [piece]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const still = reducedMotion();
    const tick = () => {
      cx += (x - cx) * (still ? 1 : 0.16);
      cy += (y - cy) * (still ? 1 : 0.16);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      x = Math.min(e.clientX + 28, innerWidth - w - 16);
      y = Math.min(e.clientY + 24, innerHeight - h - 16);
      if (!cx && !cy) { cx = x; cy = y; }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  const p = piece ?? last;
  const fl = p ? firstLine(p) : null;
  return (
    <div ref={ref} className="preview" data-show={!!piece} aria-hidden="true">
      {p && fl && (
        <>
          <p className="label mb-2">{fl.verbatim ? ui.firstLines : 'In brief'}</p>
          <p className="preview__text">{fl.text}</p>
        </>
      )}
    </div>
  );
}

export function WorkSection({ filter, setFilter }: { filter: Filter; setFilter: (f: Filter) => void }) {
  const [hover, setHover] = useState<Piece | null>(null);
  const feature = pieces.find((p) => p.slug === FEATURE_SLUG)!;
  const order = { published: 0, 'written-for': 1, sample: 2 } as const;
  const rest = useMemo(() => pieces.filter((p) => p.slug !== FEATURE_SLUG).sort((a, b) => order[a.kind] - order[b.kind]), []);
  const previews = PREVIEW_SLUGS.map((s) => rest.find((p) => p.slug === s)!).filter(Boolean);
  // With no filter, the "In print" cards sit above the index, so the index leaves them out.
  const shown = filter === 'all' ? rest.filter((p) => !PREVIEW_SLUGS.includes(p.slug)) : rest.filter((p) => p.topic === filter);
  const counts = useMemo(() => Object.fromEntries(topics.map((t) => [t.id, rest.filter((p) => p.topic === t.id).length])), [rest]);
  const published = rest.filter((p) => p.kind !== 'sample').length;
  const active = topics.find((t) => t.id === filter);

  return (
    <section id="work" className="section" data-accent="navy" aria-labelledby="work-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead id="work" dek="Bylines, briefs and drafts" />
        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <h2 id="work-title" className="sec-title lg:col-span-7">
            The <em>archive</em>
          </h2>
          <p className="text-grey italic lg:col-span-5">
            {published} published and client pieces, plus samples from her portfolio. Open any of them for a summary, a line in her own words and a link to
            the original.
          </p>
        </div>

        <div className="mt-12 lg:mt-16">
          <WorkFeature piece={feature} />
        </div>

        <div className="mt-14 lg:mt-20">
          <WorkPreviews items={previews} />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <div role="group" aria-label="Filter by subject" className="chip-row">
              <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                {ui.allWork} <span className="count">{rest.length}</span>
              </button>
              {topics.map((t) => (
                <button key={t.id} type="button" className="chip" aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>
                  {t.name} <span className="count">{counts[t.id]}</span>
                </button>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {filter === 'all' ? `Showing all ${rest.length} pieces` : `Showing ${shown.length} pieces in ${active?.name}`}
            </p>
          </div>

          <div className="lg:col-span-12">
            {shown.length === 0 ? (
              <div className="border-t border-taupe py-12">
                <p className="text-xl text-olive">{ui.emptyFilter}</p>
                <button type="button" className="btn btn-line mt-6" onClick={() => setFilter('all')}>{ui.showAll}</button>
              </div>
            ) : (
              <ol key={filter} className="list-swap border-b border-taupe">
                {shown.map((p) => (
                  <WorkRow key={p.slug} piece={p} onHover={setHover} />
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
      <FirstLinePreview piece={hover} />
    </section>
  );
}
