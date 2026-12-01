# LA EDEL — Brand Guidelines (digital application)

> **Revised (1 December 2026).** Cormorant Garamond was replaced by Castoro (text) and Noto Kufi Arabic was added for Arabic headings; gold is reserved for the wordmark, the seal and hairlines on green, never a fill or a rule under headings. See `docs/DESIGN_SYSTEM.md`.

Derived from the client's *Packaging System v1.0* (colour p.10, typography p.11, logo pp.9 and 19) and extended for screens. Where the packaging document is silent, this file records the digital decision.

## Identity

- **Wordmark**: the original vector from the PDF, letter-spaced at +300 (`--tracking-brand: 0.3em`). Never retype "LA EDEL" in Castoro as a substitute for the wordmark; `Wordmark` renders the vector as a mask. Minimum width on screen: 96 px.
- **Monogram**: the LE double ring. Used for favicon, loader, entrance curtain, section ornaments, wax seal and tissue repeat. Minimum size 12 px; keep clear space equal to the ring thickness.
- **Arabic name**: لا إيدل, set in Amiri. Appears next to the wordmark only in the footer and metadata, never as a replacement for the vector.

## Colour

Edel Green #1F3F34 leads (≈70 %), Bordeaux #6B2131 supports (≈20 %), Gold #C2A062 accents (≈10 %). Digital additions: a warm ivory canvas (#F7F3EC) so green and Bordeaux read as luxury rather than weight; `gold-ink` #7F6230 for small gold text on light grounds; `gold-soft` #D9C293 for gold on green. Semantic colours stay inside the family (success is a green, danger a Bordeaux).

Do: green sections with gold hairlines; Bordeaux for the newsletter and velvet elements; ivory product grids. Don't: gold backgrounds, gold gradients, Bordeaux body text, pure black or pure white.

## Typography

- Castoro Titling for display and headings (sentence case with a full stop for statements: "Elegance in Every Detail.").
- Jost 300/400/500 for body and interface; eyebrows uppercase, tracked 0.22em.
- Amiri for Arabic at 1.85 line height; no letter-spacing in Arabic; Latin digits for prices and quantities.
- Cormorant Garamond Italic for accents: chapter numerals, hero caption, gift messages. Use sparingly, one per section.

## Imagery

Editorial, cinematic, warm light; the dress is the protagonist (ghost-mannequin or detail crops), Italian architectural context (loggia, marble, arches). Product photography 3:4, consistent ivory ground, three frames per colourway. Generated sample imagery must be labelled as such in the interface until replaced (see `ASSET_REGISTER.md`).

## Voice

Confident, warm, unhurried; addresses the customer directly and, in Arabic, in the feminine. Short statements, one idea per line. Never promises what the business has not confirmed: delivery times, fees, fabrics, care and contact details stay as configurable placeholders until approved.

## Packaging on screen

The signature box, band, seal, tissue and card are drawn to the PDF's dimensions in the 3D scene and the CSS reveal; packaging copy is marked "concept, shown ahead of production" until the physical pieces exist.
