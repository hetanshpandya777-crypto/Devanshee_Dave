# QA log

Tools: Playwright screenshots (`qa/shoot.mjs`, six widths: 375, 390, 768, 1024, 1440, 1920), axe-core (`qa/axe.mjs`), Lighthouse 12 mobile (simulated Slow 4G, 4× CPU, headless Chromium on this PC), a fact-check script (`qa/factcheck.mjs`), and review agents (art-director, a11y-auditor, fact-checker).

## Round 1: olive and ivory edition
- **Art director:** visual identity 6, typography 6, layout 5, colour 7, storytelling 7, interactivity 6, UX 6, mobile 6, performance 7, polish 5.
  - The top ten fixes were applied: masthead clipping at 1920, a masking bug, vine overlap at 1024, monotony, ivy fading out, the rose and leaf drawings, boxed cards, footnote numbers, the mobile chip wall, and reader repetition.
- **Accessibility:** one serious finding (muted olive at 4.42:1 on small text, now 4.82:1). The moderate items were fixed too: the masthead while focused, the monogram's name, the reader's first-open name, tap targets, reduced-motion transitions and `aria-current`.
- **Fact-check:**
  - All 20 sample quotes and 24 excerpt paragraphs are verbatim, and all 7 published quotes match the sources and run under 15 words.
  - Eleven soft claims were corrected, among them the FiDi and Trade Treasury Payments order, "22 years" against "twenty years", the undated ZR post and "short fiction".
- **Lighthouse (mobile), olive edition:** Performance 87, Accessibility 96, Best Practices 100, SEO 100.

## Round 2: newspaper edition (owner redirect: "change the whole design", newspaper theme)
- **Console:** 0 errors at all six widths. **Horizontal overflow:** none at any width; on phones the filter chips scroll inside their own swipe row, as intended.
- **axe-core (WCAG 2.2 AA), 375 and 1440:** **0 violations**. Ochre italic text was 2.64:1 and is now #8A5F12, 5.0:1.
- **Lighthouse (mobile), two runs before the headline fix:**
  - Performance **82 / 90**, Accessibility **97**, Best Practices **100**, SEO **100**.
  - LCP was 3.3–3.5s and CLS 0, with TBT 140–330ms.
  - The headline (the largest paint) no longer waits for its reveal animation; see the final run below.
- **Budgets:** initial JS about 106 KB gzip (target ≤120), CSS about 11.5 KB gzip (≤30). Motion's engine (26 KB) loads when the browser is idle.

## Final run
Live numbers are recorded in the final report; local after staging: Performance 91–92, Accessibility 100, Best Practices 100, SEO 100 (TBT 150–170ms, CLS 0.011).

## Round 3: multi-page edition (owner: pages, logos, Montserrat, calligraphy, normal cursor, moving ivy)
- **Pages:** 8 pages on hash routes (#/, #/profile, #/beats, #/archive, #/method, #/record, #/garden, #/classifieds). Each has its own tab title.
- **Errors and overflow:** 0 console errors and no horizontal overflow on any page at 375 or 1440.
- **axe-core:** 0 violations on all 16 page and width combinations.

## v2: multi-page Astro edition (18 Dec 2026)
- **Build:** 34 pages (8 sections, 25 article pages and a 404) on Astro 6.4, using Vite 7 with Rollup's WebAssembly build, because Smart App Control blocks Vite 8's native bundler.
- **axe-core (WCAG 2.2 AA):** 0 violations on 10 pages at 375 and 1440. The Profile fact box was fixed: a label had been placed inside the definition list.
- **Fact-check:**
  - corrected the "Long reads" count (now 18);
  - corrected the Financial Express byline (now a guest contribution);
  - documented the edition number as the site's publish count;
  - kept the op-ed's process lines for her sign-off.
- **Art director, round 1:** pages scored 5–8. Fixes applied:
  - the full-page paper seam: the grain is now tiled into the background;
  - the active tab covering its own label;
  - dead space under the dateline;
  - justified rivers: columns are now ragged;
  - the I-bar drop cap: drop caps are now set in the cursive accent;
  - classifieds now set as dense ruled ads;
  - the Letters email breaking and the page scrolling sideways on phones;
  - the pull-quote repeating the excerpt;
  - the duplicate "synergy" joke;
  - the stray end-mark;
  - the paper-cut caption on touch.

  Declined: cutting the front-page offerings, methodology and FAQ. The owner asked for a longer front page.
- **Performance:**
  - The fixed blended grain layer and the header's backdrop blur cost about 4s of main-thread time under 4× throttling. Both were removed.
  - The Archive's islands now hydrate on idle.
- **Lighthouse (mobile), local preview:**

  | Page | Performance | Accessibility | Best Practices | SEO |
  |---|---|---|---|---|
  | Front | 96 | 100 | 100 | 100 |
  | Archive | 94–96 | 100 | 100 | 100 |
  | Article | 97 | 100 | 100 | 100 |
  | Letters | 98 | 100 | 100 | 100 |
