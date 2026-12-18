import { useEffect, useMemo, useRef, useState } from 'react';
import type { Item } from './types';

interface Props { items: Item[]; topics: { id: string; name: string }[] }
type Sort = 'paper' | 'newest' | 'oldest';

/** The Archive's primary, always-available list: filter by beat, sort by date. Rows are real links to article pages.
    A paper slip with the piece's first line follows the pointer on desktop. */
export default function ArchiveList({ items, topics }: Props) {
  const [beat, setBeat] = useState('all');
  const [sort, setSort] = useState<Sort>('paper');
  const [hover, setHover] = useState<Item | null>(null);
  const slip = useRef<HTMLDivElement>(null);

  // A beat chosen elsewhere (Classifieds, Beats drum) arrives as ?beat=<id>.
  useEffect(() => {
    const b = new URLSearchParams(location.search).get('beat');
    if (b && topics.some((t) => t.id === b)) setBeat(b);
  }, [topics]);

  const shown = useMemo(() => {
    const list = beat === 'all' ? items : items.filter((i) => i.topic === beat);
    if (sort === 'paper') return list;
    const dated = list.filter((i) => i.sortDate), undated = list.filter((i) => !i.sortDate);
    dated.sort((a, b) => (sort === 'newest' ? b.sortDate!.localeCompare(a.sortDate!) : a.sortDate!.localeCompare(b.sortDate!)));
    return [...dated, ...undated];
  }, [items, beat, sort]);
  const count = (id: string) => items.filter((i) => i.topic === id).length;

  useEffect(() => {
    const el = slip.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      el.style.transform = `translate3d(${Math.min(e.clientX + 24, innerWidth - el.offsetWidth - 16)}px, ${Math.min(e.clientY + 20, innerHeight - el.offsetHeight - 16)}px, 0)`;
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);

  const kindLabel = (i: Item) => (i.kind === 'written-for' ? `Written for ${i.outlet}` : i.outlet);
  return (
    <div>
      <div className="archive-controls">
        <div role="group" aria-label="Filter by beat" className="chip-row">
          <button type="button" className="chip" aria-pressed={beat === 'all'} onClick={() => setBeat('all')}>All <span className="count">{items.length}</span></button>
          {topics.map((t) => (
            <button key={t.id} type="button" className="chip" aria-pressed={beat === t.id} onClick={() => setBeat(t.id)}>{t.name} <span className="count">{count(t.id)}</span></button>
          ))}
        </div>
        <label className="sort-by">
          <span className="kicker">Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="paper">As filed: published, client, samples</option>
            <option value="newest">Date: newest first</option>
            <option value="oldest">Date: oldest first</option>
          </select>
        </label>
      </div>
      <p className="sr-only" aria-live="polite">{`Showing ${shown.length} pieces`}</p>
      {shown.length === 0 ? (
        <p className="border-t border-ink py-10 text-item italic">Nothing filed here yet. The intern has been notified.</p>
      ) : (
        <ol key={beat + sort} className="list-swap border-b border-hair">
          {shown.map((i) => (
            <li key={i.id}>
              <a className="entry" href={i.href} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                <span className="entry__title" style={{ viewTransitionName: `h-${i.id}` }}>
                  {i.title}{i.language && <span className="ml-2 align-middle text-fine text-grey">({i.language})</span>}
                </span>
                <span className="entry__meta">
                  <span className="entry__outlet">{kindLabel(i)}</span>
                  <span>{[i.format, i.date].filter(Boolean).join(', ')}</span>
                </span>
                <span className="entry__go" aria-hidden="true"><span className="arrow">→</span></span>
              </a>
            </li>
          ))}
        </ol>
      )}
      <div ref={slip} className="preview" data-show={!!hover} aria-hidden="true">
        {hover && (<><p className="kicker mb-2">{hover.first ? 'First lines' : 'In brief'}</p><p className="preview__text">{hover.first ?? hover.summary}</p></>)}
      </div>
    </div>
  );
}
