# Design research B: editorial / literary-journal portfolio

Sources actually read: beautifulwebtype.com (Instrument Serif specimen), a1.gallery (Instrument Serif in use, 22 sites), fonts.google.com specimen, fontsinuse.com/figma search excerpts. typewolf.com direct font URLs returned 404; siteinspire, land-book, minimal.gallery not opened (time box). Writer-site lists (thedigitallemonade.com/blog/copywriter-websites, founderjar.com/inspiration/copywriting-portfolio-examples) surfaced but only skimmed. Patterns below are principles drawn from the type evidence plus standard print-editorial practice; no site was copied.

## Type pairing evidence (Instrument Serif + sans)
- Designed by Rodrigo Fuenzalida for the agency Instrument (2022 rebrand), released on Google Fonts 2023. One weight (400) plus a true cursive italic. Condensed, high-contrast, built for display, "ill-suited to small running prose" (beautifulwebtype.com/instrument-serif/).
- That source recommends pairing with an understated neo-grotesque for body and UI labels. a1.gallery lists an "Instrument Serif and Inter" pairing and 22 sites, mostly serif, big-type, cream/beige palettes (a1.gallery/font/instrument-serif).
- Implication: DM Sans carries all body, nav, captions and small caps labels; Instrument Serif only at 40px and above, never for paragraphs. Hierarchy comes from scale and roman-versus-italic, not weight.

## Patterns

1. **Masthead hero.** Name set large in Instrument Serif like a journal title, with a thin rule and a dateline beneath (role, city, "Vol. 1, 2026"). Why: the writer reads as a publication, and the name is the brand. Ref: beautifulwebtype.com/instrument-serif ("editorial mastheads").

2. **Italic as emphasis voice.** One italic word or phrase inside each large heading, roman for the rest. Why: the italic is the font's strongest feature and gives a writer's voice without colour. Limit to one per heading, and to some headings only. Ref: same specimen; a1.gallery serif set.

3. **Contents page as navigation.** A table of contents list: section name, dotted or ruled leader, folio number (01, 02...). Anchors to sections. Why: replaces a generic nav bar with a literary device and doubles as a one-page index. Use old-style or tabular numerals in DM Sans.

4. **Issue-line metadata.** Small caps DM Sans, wide tracking, for labels: "Essay / 2025 / 1,800 words / Publication". Why: gives each piece print-style bibliographic credibility at a glance.

5. **Indexed writing samples.** Treat samples as a bibliography: ruled rows with number, title in serif, outlet and year right-aligned, topic tag, and a short one-line standfirst on hover or expand. Tag filter optional. Why: scannable for an editor or client in seconds, scales to 30 pieces, and each row can link out or open an excerpt. Ref: Instrument-style editorial lists on a1.gallery (Monograph, Offset templates).

6. **Drop cap and pull-quote in the about or featured excerpt.** A 3-line drop cap in Instrument Serif on the first paragraph of one excerpt, and one oversized pull-quote set in italic with a hanging open quote mark. Why: shows the writer's craft in situ. Use once each; drop cap must stay decorative (aria-hidden duplicates avoided by using CSS ::first-letter).

7. **Marginalia column.** On desktop, a narrow side column holds footnote-style notes, folio numbers, and small captions beside the main measure. Collapses to inline notes on mobile. Why: the asymmetric grid reads as a book page and keeps long copy at about 65 characters.

8. **Restrained olive-on-ivory palette with hairline rules.** Ivory ground, near-black olive text, one olive accent for rules, folios and links; 1px hairlines instead of cards or shadows. Why: matches the cream/beige tone dominant among Instrument Serif sites while staying distinct from the usual black-and-white agency look. Check contrast of olive on ivory for AA.

## Build notes
- Self-host both fonts (woff2), `font-display: swap`.
- Keep Instrument Serif off body copy and below roughly 28px.
- Use `font-variant-numeric` for folios; DM Sans lacks old-style figures, so fake the feel with small caps labels and tabular numerals instead.
