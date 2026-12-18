# Design notes: Devanshee Dave, collected writing

> **Owner direction, 18 Dec 2026, latest (overrides everything below): a newspaper edition.**
> Inspired by The Fold (Awwwards nominee) and a broadsheet-style writer template, without copying either. The site is a luxurious newspaper:
> - **Nameplate:** blackletter (UnifrakturMaguntia), flanked by swaying engraved ivy sprigs.
> - **Palette and colour coding:** ink on newsprint, with each section colour-coded like a paper's sections. The Profile is olive, The Beats oxblood, The Archive navy, The Method ochre, The Record teal, The Garden rose and Classifieds vermilion.
> - **Type:** Newsreader for headlines and body, Montserrat for kickers and UI.
> - **3D and interaction:**
>   - a printing-press drum for her beats;
>   - a lead story that unfolds;
>   - clippings that tilt;
>   - a halftone portrait with a colour lens.
> - **The Garden:** a living ivy canvas that follows the pointer.
> - **Still in force:** no list numbering, and her portrait on The Profile.
>
> *Earlier direction, superseded:*
> 1. **Floral, living theme.** Ivy line-work drawn from the ivy wall in her portrait, plus one terracotta rose echoing the rose on her top. Leaves unfurl on first view, sway gently and lean toward the pointer, and a vine grows down the margin as reading progress. All of it pauses off screen and stands still under reduced motion.
> 2. **Type is Montserrat** (closest to the owner's taste). Instrument Serif survives only as an italic accent: the headline's second line, her quoted lines, pull-quotes, the drop cap and the contact invitation.
> 3. **No numbering** anywhere: no 01/02 folios, list numbers or step numbers. Section markers are a small ivy leaf plus the section name.
> 4. **Use her portrait** on About, cropped to a professional head-to-waist 4:5.

**Method:** two parallel design-research passes (Awwwards portfolio, CSSDA/FWA/Godly attempts, Typewolf, Beautiful Web Type, A1 Gallery, writer-site roundups) plus a voice read of 75 of her own samples. Raw notes: `research/design-a.md`, `research/design-b.md`, `research/samples-*.md`. **Limitation:** most galleries block bots and feature designers, not writers, so the patterns below lean on print-journal convention more than on observed sites.

## What the research says (observation → implication)

1. **Writer sites are mostly template-grade** (28-site roundup: Squarespace/Wix look). The bar to clear is low, and the gap is in typography and editorial devices, not effects.
2. **Instrument Serif is a display face**: one weight, true italic, condensed, "ill-suited to small running prose" (Beautiful Web Type). It stays at 28px and above; DM Sans carries body, UI and labels. Hierarchy comes from scale and roman vs italic, never weight.
3. **Her voice is metaphor-first finance.** The Bifrost bridge for GIFT NIFTY, a ballad for market emotions, free mall samples for crypto airdrops, an India–Pakistan match for bond yields. And her own line: *"The market speaks to us through price, but its vocabulary is emotional."* The site should let visitors **read her openings**, not read about her.

## Patterns we will use (and why)

| # | Pattern | Why it fits her |
|---|---|---|
| 1 | **Magazine-cover hero with cover lines.** The name is set as a masthead; three "cover lines" quote her real sentences and open the matching piece | It shows her voice in the first screen, so the proof is the writing itself |
| 2 | **Contents as navigation.** Full-screen contents page with folios | It's a journal device, it doubles as the mobile menu, and it gives a one-pager wayfinding |
| 3 | **Bibliography-style work index.** Ruled rows: title, outlet, date, kind; hover shows the piece's first line | Editors judge by titles and outlets. It scans faster than cards and grows monthly |
| 4 | **One feature spread with a drop cap.** The strongest piece is set as a real opening page | This is the "experience the craft" moment |
| 5 | **Reader view.** A paper sheet with summary, pull-quote, and her verbatim opening for her own samples; a deep-linkable `#work/slug` | Reading, not clicking away. Shareable |
| 6 | **Marginalia column.** Folios and notes in a narrow left margin on desktop; inline on mobile | It gives a typeset-book feel and makes room for sourcing notes |
| 7 | **Specialisms as an index that filters the work.** Clicking a topic jumps to the work list filtered to it | No dead interaction; each row says one meaningful line |
| 8 | **Contact as the back page.** Deep olive, huge ivory italic invitation, email plus copy | The page ends on one clear action |
| 9 | **Paper micro-interactions.** Underlines that draw in, roman-to-italic on hover, olive text selection | Any delight stays tied to the written word |

## Type pairing
**Instrument Serif** (display, roman and italic) + **DM Sans** variable (text and UI). Both are self-hosted latin woff2. DM Sans has no old-style figures, so numerals in labels use tabular lining figures; folio numerals are set in Instrument Serif, whose figures have old-style character.

## Headline options (grounded in her samples)
1. Money has a vocabulary. I write it down.
2. Markets speak in numbers. I translate.
3. **Plain words for complicated money.** ← *pick*
4. Finance, told like a story worth finishing.
5. The market speaks in price. I write what it means.

**Pick: 3.** Every sample she has does exactly this: FIRE, bonds, airdrops and tariffs, each in a voice a non-expert finishes. It makes no claim we can't support, it reads in one breath on a 375px screen, and it splits cleanly over two art-directed lines ("Plain words for / complicated money.").
