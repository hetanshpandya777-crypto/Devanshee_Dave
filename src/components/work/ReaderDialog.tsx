import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { topics, ui } from '../../content/site';
import type { Piece } from '../../content/types';
import { pieceBySlug, readingOrder } from '../../content/work';
import { closeReader, parseHash, switchReader } from '../../lib/hooks';
import { EndMark } from '../flora/Flora';
import { Excerpt } from './Excerpt';

const kindNote: Record<Piece['kind'], string> = {
  published: 'Published',
  'written-for': 'Written for a company blog',
  sample: 'Portfolio sample',
};

/** Reader view: an accessible modal sheet for one piece. Opened by the URL hash #work/<slug>. */
export function ReaderDialog({ slug }: { slug: string | null }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const [piece, setPiece] = useState<Piece | undefined>(undefined);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const p = slug ? pieceBySlug(slug) : undefined;
    if (p) setPiece(p);
    else if (d.open) d.close();
  }, [slug]);

  // Open only once the piece's content (and its title) is in the DOM, so the dialog has its name on open.
  useLayoutEffect(() => {
    const d = dlg.current;
    if (!d || !piece || !slug || d.open) return;
    returnTo.current = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
    d.showModal();
    d.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }, [piece, slug]);

  const onClose = () => {
    document.documentElement.style.overflow = '';
    // Return focus to whatever opened the reader; after a deep link, to the work section.
    const back = returnTo.current ?? document.getElementById('work');
    back?.focus({ preventScroll: !!returnTo.current });
    returnTo.current = null;
    if (parseHash(window.location.hash).read) closeReader();
  };

  const topic = piece ? topics.find((t) => t.id === piece.topic)?.name : '';
  const idx = piece ? readingOrder.findIndex((p) => p.slug === piece.slug) : -1;
  const next = idx >= 0 ? readingOrder[(idx + 1) % readingOrder.length] : undefined;
  const prev = idx >= 0 ? readingOrder[(idx - 1 + readingOrder.length) % readingOrder.length] : undefined;
  // Skip the pull-quote when the same line already sits in the opening lines below it.
  const norm = (t: string) => t.replace(/[’']/g, "'").replace(/\s+/g, ' ');
  const showQuote = !!piece?.quote && !(piece.excerpt ?? []).some((p) => norm(p).includes(norm(piece.quote!)));

  useEffect(() => {
    dlg.current?.scrollTo({ top: 0 });
  }, [piece]);

  return (
    <dialog
      ref={dlg}
      className="reader"
      aria-labelledby="reader-title"
      onCancel={(e) => {
        e.preventDefault(); // route Esc through the hash so history stays in step
        closeReader();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dlg.current) closeReader(); // click on the backdrop
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest('a,button') && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        if (e.key === 'ArrowRight' && next) switchReader(next.slug);
        if (e.key === 'ArrowLeft' && prev) switchReader(prev.slug);
      }}
    >
      {piece && (
        <article>
          <div className="reader__close">
            <p className="label">{topic}</p>
            <button type="button" className="menu-btn" onClick={closeReader} aria-label={ui.readerClose}>
              {ui.close}
              <span className="menu-btn__icon">
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </div>

          <div className="px-[clamp(1.25rem,4vw,3rem)] pt-8 pb-14 sm:pt-12">
            <p className="label">
              {[kindNote[piece.kind], piece.format, piece.language].filter(Boolean).join(', ')}
            </p>
            <h2 id="reader-title" className="mt-4 text-title leading-[1.15] font-light tracking-[-0.03em] text-olive">
              {piece.title}
            </h2>
            <p className="mt-4 text-small text-olive-muted">
              {piece.kind !== 'sample' && (
                <span className="font-medium text-olive">{piece.kind === 'written-for' ? `Written for ${piece.outlet}` : piece.outlet}</span>
              )}
              {piece.kind !== 'sample' && piece.date && <>, {piece.date}</>}
            </p>

            <hr className="rule my-8" />

            <p className="lead text-charcoal">{piece.summary}</p>

            {showQuote && (
              <blockquote className="mt-10">
                <p className="pullquote">{piece.quote}</p>
              </blockquote>
            )}

            {piece.excerpt && (
              <section className="mt-12" aria-label="Opening lines">
                <p className="label mb-4">Opening lines, in her words</p>
                <Excerpt paragraphs={piece.excerpt} className="dropcap" />
                <p className="mt-2" aria-hidden="true">
                  <EndMark />
                </p>
              </section>
            )}

            {piece.note && <p className="label mt-10 border-l-2 border-terracotta pl-4">{piece.note}</p>}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={piece.url} target="_blank" rel="noopener" className="btn btn-solid">
                {piece.linkLabel} <span className="arrow-ne" aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            {next && (
              <div className="mt-16 border-t border-taupe pt-6">
                <p className="label">Next piece</p>
                <button type="button" className="group mt-2 flex w-full items-baseline justify-between gap-6 text-left" onClick={() => switchReader(next.slug)}>
                  <span className="text-item leading-snug font-light tracking-[-0.02em] text-charcoal transition-colors group-hover:text-olive">{next.title}</span>
                  <span className="arrow text-olive" aria-hidden="true">→</span>
                </button>
                <p className="label mt-3 hidden lg:block">Use the ← and → keys to move between pieces.</p>
              </div>
            )}
          </div>
        </article>
      )}
    </dialog>
  );
}
