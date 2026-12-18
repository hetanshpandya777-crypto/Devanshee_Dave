import { useEffect, useRef, useState } from 'react';
import { nav, person, ui } from '../../content/site';
import { pageHref, useScrollState } from '../../lib/hooks';

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {open ? (
        <path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      ) : (
        <path d="M2 4 H14 M2 8 H14 M2 12 H14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      )}
    </svg>
  );
}

/** The section tab strip: a colour tab per newspaper section, plus the full-screen Contents. */
export function Masthead({ active }: { active: string }) {
  const { hidden } = useScrollState();
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Choosing a page from Contents: close the menu and let the link turn the page (the app moves focus there).
  const pick = () => {
    navigating.current = true;
    setOpen(false);
  };

  return (
    <>
      <header className="tabs" data-hidden={hidden && !open}>
        <div className="wrap flex h-full items-stretch justify-between gap-4">
          <a href={pageHref('')} className="monogram">
            Dd<span className="sr-only">, {person.name}: back to the front page</span>
          </a>
          <nav aria-label="Sections" className="tabs__list">
            {nav.map((n) => (
              <a key={n.id} href={pageHref(n.path)} className="tab" data-accent={n.accent} aria-current={active === n.path ? 'page' : undefined}>
                {n.short}
              </a>
            ))}
          </nav>
          <button ref={btn} type="button" className="menu-btn" aria-expanded={open} aria-controls="contents" onClick={() => setOpen(true)}>
            {ui.contents}
            <span className="menu-btn__icon"><MenuIcon open={false} /></span>
          </button>
        </div>
      </header>

      <dialog
        id="contents"
        ref={dlg}
        className="toc on-dark"
        aria-label={ui.contents}
        onClose={() => {
          setOpen(false);
          if (!navigating.current) btn.current?.focus();
          navigating.current = false;
        }}
      >
        <div className="wrap flex min-h-full flex-col pb-10">
          <div className="flex items-center justify-between" style={{ height: 'var(--head-h)' }}>
            <span className="monogram" aria-hidden="true">Dd</span>
            <button type="button" className="menu-btn" aria-expanded={open} aria-controls="contents" onClick={() => setOpen(false)}>
              {ui.close}
              <span className="menu-btn__icon"><MenuIcon open /></span>
            </button>
          </div>
          <p className="mt-6 font-[family-name:var(--font-black)] text-5xl leading-none md:text-7xl">In this edition</p>
          <nav aria-label="Sections" className="mt-8">
            <ol>
              {nav.map((n, i) => (
                <li key={n.id} style={{ ['--i' as string]: i }}>
                  <a href={pageHref(n.path)} className="toc__item" data-accent={n.accent} aria-current={active === n.path ? 'page' : undefined} onClick={pick}>
                    <span className="toc__swatch" aria-hidden="true" />
                    <span className="t">{n.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </dialog>
    </>
  );
}
