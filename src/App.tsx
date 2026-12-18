import { lazy, Suspense, useCallback, useState } from 'react';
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

export default function App() {
  const active = useActiveSection(ids);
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
        <About />
        <Services onPick={pickTopic} />
        <WorkSection filter={filter} setFilter={setFilter} />
        <Approach />
        <Timeline />
        <Garden />
        <Contact />
      </main>
      <Footer />
      <ReaderDialog slug={slug} />
      <Suspense fallback={null}>
        <Cursor />
      </Suspense>
    </>
  );
}
