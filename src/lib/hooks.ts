import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';

/* Routing (hash only; GitHub Pages has no SPA fallback).
   #/            front page          #/archive          a section page
   #/archive/read/<slug>              the reader, open over that page
   Old one-page links (#work/<slug>, #about, …) still land in the right place. */
const PAGES: Record<string, string> = { cover: '', about: 'profile', writes: 'beats', work: 'archive', approach: 'method', journey: 'record', garden: 'garden', 'off-beat': 'garden', contact: 'classifieds' };
export interface Route { path: string; read: string | null }

export function parseHash(hash: string): Route {
  const h = decodeURIComponent(hash.replace(/^#\/?/, ''));
  if (h.startsWith('work/')) return { path: 'archive', read: h.slice(5) || null };
  if (h in PAGES) return { path: PAGES[h], read: null };
  const parts = h.split('/').filter(Boolean);
  const i = parts.indexOf('read');
  if (i >= 0) return { path: parts.slice(0, i).join('/'), read: parts[i + 1] ?? null };
  return { path: parts.join('/'), read: null };
}

const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};
const getHash = () => window.location.hash;

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribeHash, getHash, () => '');
  return useMemo(() => parseHash(hash), [hash]);
}

const href = (path: string, read?: string) => `#/${path}${read ? `${path ? '/' : ''}read/${read}` : ''}`;
export const pageHref = (path: string) => `#/${path}`;
const replaceHash = (h: string) => {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${h}`);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
};

let pushedByUs = false;

export function useReaderSlug(): string | null {
  return useRoute().read;
}

/** Opens the reader over the current page; Back closes it. */
export function openReader(slug: string) {
  pushedByUs = true;
  window.location.hash = href(parseHash(window.location.hash).path, slug);
}

/** Moves the open reader to another piece without adding a history entry, so Back still closes it. */
export function switchReader(slug: string) {
  replaceHash(href(parseHash(window.location.hash).path, slug));
}

export function closeReader() {
  const { path } = parseHash(window.location.hash);
  if (pushedByUs && window.history.length > 1) {
    pushedByUs = false;
    window.history.back();
  } else {
    replaceHash(href(path)); // arrived by a direct link: drop the reader, stay on the page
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
