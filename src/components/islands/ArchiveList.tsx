import { useEffect, useMemo, useState } from 'react';
import type { Item } from './types';

interface Props { items: Item[]; sections: { id: string; name: string }[] }
type Sort = 'paper' | 'newest' | 'oldest';

// Older links (the Beats drum, bookmarks) still say ?beat=<topic>; map them onto the portfolio tabs.
const LEGACY: Record<string, string> = { markets: 'markets-wealthtech', fintech: 'fintech-ai', crypto: 'fintech-ai', business: 'all' };

/** The portfolio (the brief's section 4): filter tabs by category, then a grid of cards. Each card carries the outlet,
    the title (opens the piece's own page), a one-line excerpt, and a link to the original. Tabs with no pieces stay hidden. */
export default function ArchiveList({ items, sections }: Props) {
  const [tab, setTab] = useState('all');
  const [sort, setSort] = useState<Sort>('paper');
  const count = (id: string) => items.filter((i) => i.section === id).length;
  const tabs = sections.filter((s) => count(s.id) > 0);

  // A tab chosen elsewhere (Services, the Beats drum) arrives as ?beat=<id>.
  useEffect(() => {
    const raw = new URLSearchParams(location.search).get('beat');
    const b = raw ? (LEGACY[raw] ?? raw) : null;
    if (b && (b === 'all' || tabs.some((t) => t.id === b))) setTab(b);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = useMemo(() => {
    const list = tab === 'all' ? items : items.filter((i) => i.section === tab);
    if (sort === 'paper') return list;
    const dated = list.filter((i) => i.sortDate), undated = list.filter((i) => !i.sortDate);
    dated.sort((a, b) => (sort === 'newest' ? b.sortDate!.localeCompare(a.sortDate!) : a.sortDate!.localeCompare(b.sortDate!)));
    return [...dated, ...undated];
  }, [items, tab, sort]);

  const tag = (i: Item) => (i.kind === 'written-for' ? `Written for ${i.outlet}` : i.outlet);
  const out = (i: Item) => (i.linkLabel?.startsWith('Watch') ? 'Watch' : 'Read Piece');
  return (
    <div>
      <div className="archive-controls">
        <div role="group" aria-label="Filter by category" className="chip-row">
          <button type="button" className="chip" aria-pressed={tab === 'all'} onClick={() => setTab('all')}>All <span className="count">{items.length}</span></button>
          {tabs.map((t) => (
            <button key={t.id} type="button" className="chip" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>{t.name} <span className="count">{count(t.id)}</span></button>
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
        <ul key={tab + sort} className="pcards list-swap">
          {shown.map((i) => (
            <li key={i.id} className="pcard">
              <p className="pcard__tag">{tag(i)}</p>
              <h3 className="pcard__title" style={{ viewTransitionName: `h-${i.id}` }}>
                <a href={i.href}>{i.title}</a>{i.language && <span className="ml-2 align-middle text-fine text-grey">({i.language})</span>}
              </h3>
              <p className="pcard__line">{i.summary}</p>
              <div className="pcard__foot">
                <span className="pcard__meta">{[i.format, i.date].filter(Boolean).join(', ')}</span>
                {i.url && (
                  <a className="pcard__out" href={i.url} target="_blank" rel="noopener">
                    {out(i)}<span className="sr-only">: {i.title} (opens in a new tab)</span>
                    <svg className="arrow-ne" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 12.5L12.5 3.5M5.5 3.5L12.5 3.5L12.5 10.5" /></svg>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
