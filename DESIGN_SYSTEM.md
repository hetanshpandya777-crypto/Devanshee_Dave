# Design system: Devanshee Dave

> **Current edition (18 Dec 2026): newspaper.** Tokens live in `src/styles.css`.
> - **Colours:**
>   - ink #161616, paper #F2EFE9, paper-2 #E8E3D9, grey #57534C (6.4:1), hairline #B5AFA3;
>   - section colours, set per section through `data-accent` (→ `--accent`): olive #4E5E2F, oxblood #7C1F2D, navy #1F3B63, ochre #C08A28 (fill only; #8A5F12 when used as text), teal #1D6566, rose #A8435F, vermilion #B13A27.
> - **Type:** UnifrakturMaguntia (the nameplate only), Newsreader variable (headlines and body), Montserrat variable (kickers and UI).
> - **Components:** `SectionHead` (thick rule, colour tab, dek), the tab strip, the nameplate, `.lead-band`, `.box`, `.coverline`, `.halftone` lens, `.figures`, the press `.drum`, the `.unfold` lead story, `.clipping`, `.entry` index, `.ad` classifieds, and the `Garden` canvas.
> - **Unchanged:** the ivy `Vine`/`IvyLeaf`/`Rose` system, the reader dialog, the hash routing and the reduced-motion rules.
> - The notes below describe the previous olive edition and are kept for the record.

The source of truth is `src/styles.css` (`@theme` and `:root`). This page explains it. Owner direction is binding: a floral, living ivy theme; Montserrat; no numbering; one terracotta rose.

## Colour tokens

| Token | Hex | Role | Contrast note |
|---|---|---|---|
| `olive` | #414B32 | Headings, buttons, nav, highlight sections | Ivory on it 8.2:1 |
| `olive-muted` | #636E4C | Secondary text, labels, rules | 4.8:1 on ivory. Deepened from the brief's #697451, which measured 4.42:1 and failed AA for 13–14px text |
| `sage` | #A5AE91 | One section background only (Off the beat) | Charcoal text only (6.2:1). Never put olive text on it |
| `ivory` | #F5F1E8 | Page background | Never use sage text on it |
| `paper` | #FCFAF5 | Reader sheet, the first-lines slip | — |
| `charcoal` | #292B25 | Body text | — |
| `taupe` | #B9AD9B | Hairlines | Never use for text |
| `terracotta` | #B8755D | The single accent: the rose, the drop cap, quote marks | 3.25:1, so only at 24px and up or for non-text |
| `gold` | #B7A16B | Hairlines on the feature, fleurons, the portrait arch, the masthead rule | Never use for text |

Proportions: about 70% ivory and paper, 20% the olive family, 10% accents.

## Type

- **Montserrat** (variable, latin, self-hosted, about 38 KB) carries everything. Display sizes use weight 200 with tight tracking (−0.035 to −0.055em). Body text is 400 at 17–18px with 1.7 line height. Labels are 500–600.
- **Instrument Serif Italic** is an accent only. It appears in five places:
  - the headline's second line;
  - her quoted lines (cover lines, About statement);
  - pull-quotes;
  - the drop cap;
  - the contact invitation and the intro mark.
- **Fallbacks are metric-matched** (`Montserrat Fallback`, `Instrument Serif Fallback`), so swapping in the web font doesn't shift the layout.
- **Scale** (`:root`): `--step--1` labels 13–14 · `--step-0` body 17–18 · `--step-1` lead 19–22 · `--step-3` section titles 32–52 · `--step-4` headline 38–84 · masthead 13cqi of the cover column (19.5cqi on phones), so the name always fills the measure and never clips.
- **Named component sizes** (`@theme`, used as Tailwind utilities): `text-fine` 13 · `text-small` 15 · `text-item` 20 · `text-entry` 21–30 · `text-title` 24–36.
- **Markers:** tracked small capitals (`.folio`: 12px, 600, 0.22em, uppercase) with an ivy leaf. **No numbers.**

## Motion

- **Easing:** `--ease-page` cubic-bezier(.22,1,.36,1) and `--ease-soft`.
- **Transform and opacity only.**
- **One page-load moment:**
  - the once-per-session olive curtain (1.1s, skippable with any click or key);
  - the headline mask reveal;
  - staggered fades.
- **Ivy:**
  - leaves unfurl once (`.ivy-grow` → `.is-grown`);
  - they sway only while on screen (`.is-live`, IntersectionObserver);
  - the hero cascade leans up to 5° toward a fine pointer;
  - a margin vine grows with reading progress (outer and inner counter-translate) on screens 1280px and wider.
- **`prefers-reduced-motion`:** all of it is static and all content is visible.

## Components (`src/components`)

| Component | What it is | Notes |
|---|---|---|
| `layout/Masthead` | Fixed bar with the monogram, issue line and Contents button | Hides on scroll down and shows on scroll up. Always shown while it holds focus |
| Contents (in `Masthead`) | Full-screen native `<dialog>` | Focus is contained and Esc closes it. Picking a section focuses that section. `aria-current="location"` |
| `Hero` | Magazine cover: masthead name, rule row, headline, intro, two CTAs, three cover lines | Cover lines are buttons that open the reader |
| `About` | Arched portrait with gold arch and climbing ivy, her quoted statement, bio with inline source links | Portrait is AVIF/WebP/JPEG at 320 and 384w, lazy |
| `Services` | Topic index | A row sets the work filter and moves focus to `#work` |
| `work/WorkSection` | Feature spread (drop cap), "In print" columns, filter chips, bibliographic index, desktop first-lines slip | Chips use `aria-pressed` and announce through a live region. On phones the chips are a single swipe row |
| `work/ReaderDialog` | Reader sheet with summary, pull-quote (skipped when it repeats the excerpt), verbatim opening lines, source link, Next piece | Hash `#work/<slug>`. Back closes it. ←/→ move between pieces |
| `Sections` | Approach (steps hanging off one ivy stem), Journey (vine line), Off the beat (sage), Contact (olive), Footer | Copy email reports through `role="status"` |
| `flora/Flora` | `Vine`, `IvyLeaf`, `Rose`, `EndMark`, `Fleuron`, and the `useLive` hook | Leaves sit on cubic-bezier stems by maths; there is no DOM measuring |
| `ui/*` | `Folio`, `Reveal` (motion `m`), `MagneticLink` (≤8px pull), `Cursor` (fine pointers only, lazy chunk) | — |

## Rules of use

- Ornament never touches text. The hero cascade shows only at 1280px and wider; below that a low sprig sits beside "Dave".
- There is one rose per page, in the hero. Everywhere else uses ivy leaves.
- Paper grain is a 7% SVG `feTurbulence` overlay. There are no texture images.
- Every hover has a click and keyboard equivalent. Touch targets are at least 44px (`.tap` on small text links).
- Content lives in `src/content/*.ts`. Components never hold facts.

## Audit (18 Dec 2026)

- **Colours:** 0 hard-coded hex or rgb values in components. One shadow used raw rgb; it now uses `color-mix` on the charcoal token.
- **Sizes:** 12 one-off `text-[…]` values replaced by the five named size tokens. 0 left.
