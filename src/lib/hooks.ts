import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/* Hash grammar: only "#work/<slug>" opens the reader. Every other hash is a plain section anchor. */
const READER_PREFIX = '#work/';
const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const getHash = () => window.location.hash;

let pushedByUs = false;

export function useReaderSlug(): string | null {
  const hash = useSyncExternalStore(subscribeHash, getHash, () => '');
  return hash.startsWith(READER_PREFIX) ? decodeURIComponent(hash.slice(READER_PREFIX.length)) : null;
}

export function openReader(slug: string) {
  pushedByUs = true;
  window.location.hash = `work/${slug}`; // pushes a history entry, so Back closes the reader
}

/** Moves the open reader to another piece without adding a history entry, so Back still closes it. */
export function switchReader(slug: string) {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#work/${slug}`);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function closeReader() {
  if (pushedByUs && window.history.length > 1) {
    pushedByUs = false;
    window.history.back();
  } else {
    // Arrived by deep link: drop the reader hash without leaving the page.
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#work`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}

/** Which section is in view, for the Contents menu and the masthead. */
export function useActiveSection(ids: string[], version = 0) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids, version]);
  return active;
}

/** Masthead hides on scroll down and returns on scroll up. */
export function useScrollState() {
  const [state, setState] = useState({ hidden: false, solid: false });
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const hidden = y > 240 && y > last + 4 ? true : y < last - 4 ? false : undefined;
        last = y;
        setState((s) => {
          const next = { hidden: hidden ?? s.hidden, solid: y > 24 };
          if (y < 120) next.hidden = false;
          return next.hidden === s.hidden && next.solid === s.solid ? s : next;
        });
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return state;
}

/** Adds a class once the element enters the viewport. */
export function useInView<T extends Element>(opts: IntersectionObserverInit = { rootMargin: '0px 0px -12% 0px' }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

export function useCopy(text: string, ms = 2200) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    window.setTimeout(() => setStatus('idle'), ms);
  }, [text, ms]);
  return { status, copy };
}

export const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
