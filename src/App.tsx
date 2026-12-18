import { useCallback, useEffect, useRef, useState } from 'react';
import { humour, nav, person, ui } from './content/site';
import type { TopicId } from './content/types';
import { pageHref, useRoute } from './lib/hooks';
import { Masthead } from './components/layout/Masthead';
import { VineProgress } from './components/layout/VineProgress';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WorkSection, type Filter } from './components/work/WorkSection';
import { ReaderDialog } from './components/work/ReaderDialog';
import { Approach, Contact, Footer, Timeline } from './components/Sections';
import { Garden } from './components/Garden';

const today = () => new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Inner pages carry a compact nameplate: the name (a link home) and today's dateline. */
function PageMasthead() {
  return (
    <div className="wrap pt-[calc(var(--head-h)+1rem)]">
      <a href={pageHref('')} className="nameplate__mini">{person.name}</a>
      <div className="dateline mt-1">
        <span>{today()}</span>
        <span className="motto">{humour.forecast}</span>
        <span>{person.location} edition</span>
      </div>
    </div>
  );
}

function Spiked() {
  return (
    <section className="section" data-accent="vermilion">
      <div className="wrap text-center">
        <p className="kicker">Page not found</p>
        <h1 className="sec-title mt-4">{humour.spiked}</h1>
        <a href={pageHref('')} className="btn btn-solid mt-8">{ui.backToTop}</a>
      </div>
    </section>
  );
}

export default function App() {
  const { path, read } = useRoute();
  const [filter, setFilter] = useState<Filter>('all');
  const main = useRef<HTMLElement>(null);
  const page = nav.find((n) => n.path === path);

  // New page: start at the top, move focus to the page, and name the tab. (Opening the reader keeps the page as it is.)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = page && page.path ? `${page.label} · ${person.name}, ${person.role}` : `${person.name}, ${person.role}: plain words for complicated money`;
    if (path || window.location.hash) main.current?.focus({ preventScroll: true });
  }, [path, page]);

  // Choosing a beat filters the archive and turns to that page.
  const pickTopic = useCallback((id: TopicId) => {
    setFilter(id);
    window.location.hash = pageHref('archive');
  }, []);

  let body;
  switch (path) {
    case '': body = <Hero />; break;
    case 'profile': body = <About />; break;
    case 'beats': body = <Services onPick={pickTopic} />; break;
    case 'archive': body = <WorkSection filter={filter} setFilter={setFilter} />; break;
    case 'method': body = <Approach />; break;
    case 'record': body = <Timeline />; break;
    case 'garden': body = <Garden />; break;
    case 'classifieds': body = <Contact />; break;
    default: body = <Spiked />;
  }

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{ui.skip}</a>
      <Masthead active={path} />
      <VineProgress key={path} />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        {path !== '' && page && <PageMasthead />}
        {body}
      </main>
      <Footer />
      <ReaderDialog slug={read} />
    </>
  );
}
