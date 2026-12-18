# Design research A: editorial writer portfolio (olive + ivory, Instrument Serif + DM Sans)

Method note: Awwwards portfolio listing was readable (only designer/developer folios, almost no writers). Godly redirected to a generic gallery, so I did not use it. CSSDA/FWA were not fetched. I opened zadiesmith.com, annfriedman.com, audreychoustudios.com and a FounderJar list of 28 writer sites. Most writer sites are template-grade (Squarespace/Wix), so the best ideas come from the editorial and designer folios plus print-journal conventions. Observed facts are marked (seen); the rest is craft recommendation. Principles only, do not copy.

## Patterns

1. **Masthead hero, not a banner.** One oversized serif line (name or a one-sentence positioning) set large with generous ivory space, a small DM Sans dateline above ("Content writer / Issue 01 / City"). Italic Instrument Serif on one or two words only. Audrey Chou's hero is name + one-sentence descriptor + a single link (seen); Zadie Smith's pairs a display sans with a calm 23px body (seen). Why: reads like a journal cover, signals taste before any claim. Refs: audreychoustudios.com, zadiesmith.com.

2. **Quiet running header / folio nav.** Wordmark left, 3-4 anchors right (Work, About, Contact), tiny caps DM Sans, underline-on-hover; becomes a sticky slim bar with a scroll-progress hairline in olive. Why: a one-pager needs wayfinding, but a journal keeps its furniture small. Ref: awwwards.com/websites/portfolio/ (filter minimal single-page entries).

3. **Table-of-contents work index.** Writing samples as a ruled list: number, serif title, outlet, year, tag, right-aligned arrow. Hover reveals a preview (pull quote or first line) and the row inverts to olive. Why: writers are judged by titles and outlets; a list scans faster than cards and scales as work grows. Ann Friedman uses plain category tiles (Books, Audio, Features, Newsletter) (seen), a useful sorting idea but visually weak.

4. **Asymmetric 12-col editorial grid.** Narrow marginal column for labels/dates/footnotes, wide column for text, occasional pull quote breaking the measure; headings hang into the left margin. Keep body at 60-70 characters. Why: gives the page a typeset-book feel and room for marginalia (roles, word counts) without clutter.

5. **Scroll as reading order.** Sections behave like numbered articles (I. Selected work, II. About, III. Process, IV. Contact) with soft fade-and-rise reveals (CSS only, `prefers-reduced-motion` respected), sticky section label in the margin. No scroll-jacking. Why: story pacing without hurting accessibility or performance.

6. **Micro-interactions that feel like paper.** Link underline that draws left to right; italic serif swap on hover (DM Sans label becomes Instrument Serif Italic); custom text-selection in olive; a subtle cursor-follow preview on index rows (desktop only). Why: delight tied to the written word, not generic motion.

7. **Contact as a closing colophon.** Full-width olive block, huge serif invitation ("Let's write something"), email as the primary link with copy-to-clipboard feedback, small secondary list (LinkedIn, rate/availability line), one short form at most. Audrey Chou ends with Contact + newsletter prompt (seen); Zadie Smith's single "be first to hear" capture (seen). Why: one clear action, ends the page like a journal's back page.

8. **Mobile as a single reading column.** Name set at clamp(2.5rem,10vw,4rem), index rows stack (title above, outlet/year below), 44px tap targets, hamburger replaced by a 3-link inline nav or a full-screen ivory sheet, margin notes fold under their paragraph. Test at 375/768/1440.

## Colour/type notes (observed)
Zadie Smith: 68px display / 23px body, sand-gold #E0D299 accent on white (seen). Ann Friedman: single deep red #730F1F on white, 17.7px sans (seen). Takeaway: one confident accent and large body text beat decoration; olive on ivory should hold the same restraint.
