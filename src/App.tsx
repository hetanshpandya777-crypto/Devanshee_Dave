import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { nav, ui } from './content/site';
import type { TopicId } from './content/types';
import { useActiveSection, useReaderSlug } from './lib/hooks';
import { Masthead } from './components/layout/Masthead';
import { VineProgress } from './components/layout/VineProgress';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WorkSection, type Filter } from './components/work/WorkSection';
import { ReaderDialog } from './components/work/ReaderDialog';
import { Approach, Contact, Footer, Timeline } from './components/Sections';
import { Garden } from './components/Garden';

const Cursor = lazy(() => import('./components/ui/Cursor'));
const ids = nav.map((n) => n.id);

/** Sets the edition in stages: the front page first, then one section per idle moment, so no single task blocks the page. */
function useStagedSections(total: number) {
  const [count, setCount] = useState(1);
  useEffect(() => {
    if (count >= total) {
      // A link straight to a section (#work, #contact…) lands once that section exists.
      const id = location.hash.slice(1);
      if (id && !id.startsWith('work/')) document.getElementById(id)?.scrollIntoView();
      return;
    }
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const h = idle(() => setCount((c) => c + 1), { timeout: 400 });
    return () => cancel(h);
  }, [count, total]);
  return count;
}

export default function App() {
  const staged = useStagedSections(8);
  const active = useActiveSection(ids, staged);
  const slug = useReaderSlug();
  const [filter, setFilter] = useState<Filter>('all');

  // Choosing a subject in "What I write" filters the index and takes the reader there.
  const pickTopic = useCallback((id: TopicId) => {
    setFilter(id);
    requestAnimationFrame(() => {
      const el = document.getElementById('work');
      el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      el?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">{ui.skip}</a>
      <Masthead active={active} />
      <VineProgress />
      <main id="main" tabIndex={-1}>
        <Hero />
        {staged > 1 && <About />}
        {staged > 2 && <Services onPick={pickTopic} />}
        {staged > 3 && <WorkSection filter={filter} setFilter={setFilter} />}
        {staged > 4 && <Approach />}
        {staged > 5 && <Timeline />}
        {staged > 6 && <Garden />}
        {staged > 7 && <Contact />}
      </main>
      {staged > 7 && <Footer />}
      <ReaderDialog slug={slug} />
      <Suspense fallback={null}>
        <Cursor />
      </Suspense>
    </>
  );
}
