import { getCollection, type CollectionEntry } from 'astro:content';
export type Work = CollectionEntry<'work'>;

const rank = { published: 0, 'written-for': 1, sample: 2 } as const;
/** Reading order: published, then client, then samples; newest first within each. */
export async function allWork(): Promise<Work[]> {
  const all = await getCollection('work');
  return all.sort((a, b) => rank[a.data.kind] - rank[b.data.kind] || (b.data.sortDate ?? '').localeCompare(a.data.sortDate ?? '') || a.data.title.localeCompare(b.data.title));
}
export const FEATURE = 'gift-nifty';
export const byline = (w: Work['data']) =>
  w.kind === 'published' && w.note?.startsWith('Guest contribution') ? `Guest contribution by Devanshee Dave · ${w.outlet}${w.date ? ` · ${w.date}` : ''}`
  : w.kind === 'published' ? `By Devanshee Dave · Published in ${w.outlet}${w.date ? ` · ${w.date}` : ''}`
  : w.kind === 'written-for' ? `Written by Devanshee Dave for ${w.outlet}${w.date ? ` · ${w.date}` : ''} (published without a byline)`
  : `By Devanshee Dave · Portfolio sample · ${w.format}${w.language ? ` in ${w.language}` : ''}`;
