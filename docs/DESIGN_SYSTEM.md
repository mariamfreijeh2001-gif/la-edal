# LA EDEL design system v2

Version 2, December 2026, written after the research programme under `docs/research/`. Tokens live in `src/styles/tokens.css` (read by Tailwind v4 as `@theme`), shared CSS components in `src/app/globals.css`, React primitives under `src/components/`. The internal preview at `/en/design-system` and `/ar/design-system` (`noindex`) renders every token, role and component in its states; compare with it before touching code.

## 1. Principles

1. **Type carries the identity; effects do not.** Every house studied owns two or three faces and sets the serif light at large sizes (Cucinelli, Ounass, Valentino: `docs/research/ANTI_GENERIC_DESIGN_RESEARCH.md §2.1`); Burberry's 2018 sans wordmark was reverted in 2023 (`§2.2`). So: no gradients, glows, textures or watermarks.
2. **Small, light interface text.** The Row, Khaite and Ounass set body at 13 px and card names at 11 to 12 px, weight 300 to 400 (`docs/research/LUXURY_DESIGN_RESEARCH.md §2.1` item 1). Desktop body is 14 px; phones keep 15 px for Apple's and Google's floors (`docs/research/MOBILE_UX_RESEARCH.md §6`).
3. **One accent, used for state.** Cucinelli, Ounass and Valentino are near-black on off-white and let the photography bring colour; the accent marks hover, sale and error, never decoration (`ANTI_GENERIC §2.4`). Ours is Bordeaux.
4. **Hairlines, not boxes.** Ounass divides panels with a 1 px line and a 4 % shadow (`ANTI_GENERIC §2.4`); none of fourteen sites shadows a card and radius is 0 on all but two (`LUXURY §2.1` items 4 to 5).
5. **Asymmetry signals a decision.** Centred stacks of equal cards are the template sequence (`ANTI_GENERIC §1`, layout); the counter is a twelve-column grid at 5/7 and 7/5 splits, spacing scaled by section weight (`§2.3`).
6. **Hover swaps the image; nothing else moves.** Elie Saab, Zimmermann, The Row and Ounass cross-fade to a second photograph and never scale it (`LUXURY §2.1` item 8). Feedback is 120 to 200 ms, reveals 500 to 700 ms, nothing loops (`ANTI_GENERIC §2.5`).
7. **One header on phones, one contextual action.** No luxury mobile site observed carries a tab bar, and a tab bar is for navigation, not actions (`MOBILE_UX §2`, `§8` items 1 to 2).
8. **Copy names a thing.** Fabric, silhouette, one detail, fit, model line (`ANTI_GENERIC §2.6`, `§4`); headlines name a dress, a place or an occasion, never a virtue (`docs/research/MOBILE_AUDIT.md §3` item 7).

## 2. Type system

Five self-hosted faces (`src/lib/fonts.ts`), three of them Latin, the ceiling real houses keep to (`ANTI_GENERIC §2.1`, `§3.2`).

| Token | Face | Weights | Role |
|---|---|---|---|
| `--font-display` | Castoro Titling | 400 | Capitals only: wordmark, titles, product names; 20 px and above, never sentences (`ANTI_GENERIC §3.2`). |
| `--font-serif` | Castoro | 400, italic | The same designer's text face: `.lede`, `.prose-edel`, `.accent`. |
| `--font-body` | Jost | 300, 400, 500 | Everything functional: body, navigation, labels, prices, forms. |
| `--font-arabic` | Amiri | 400, 700 | Arabic paragraphs and interface text (Naskh for text, `§3.4`). |
| `--font-arabic-display` | Noto Kufi Arabic | 400, 500 | Arabic headings and labels, never letter-spaced (`§3.4`). |

Cormorant Garamond and `--font-accent` are gone; the italic comes from Castoro.

### Roles and sizes

Display sizes follow the measured 24 to 64 px range at one light weight (`LUXURY §3`, Type); phone H1s are 28 px so they hold to two lines (`MOBILE_UX §9` item 9, `MOBILE_AUDIT §1`).

| Class | Phone | ≥ 640 | ≥ 1024 | ≥ 1280 | Notes |
|---|---|---|---|---|---|
| `.display-xl` | 28 | 36 | 48 | 56 | Castoro Titling, line-height 1.1 |
| `.display-lg` | 24 | 30 | 40 | | line-height 1.15 |
| `.display-md` | 20 | 24 | 30 | | line-height 1.2 |
| `.display-sm` | 16 | 18 | 20 | | the smallest heading role |
| `.lede` | 17 | | 19 | | Castoro, line-height 1.6 |
| `.prose-edel` | 16 | | 17 | | Castoro, line-height 1.7 |
| body | 15 | | 14 | | Jost 400, line-height 1.6, tabular figures |
| `.eyebrow` | 11 | | | | caps, tracking 0.12em, stone |
| `.caps-xs` / `-sm` / `-md` | 10 / 11 / 12 | | | | caps, tracking 0.12em |
| `.nav-link` | 12 | | | | caps, tracking 0.14em |
| `.btn-*` | 12 | | | | caps, 0.12em, 48 px tall |
| `.field` | 16 | | 15 | | 16 px on phones so iOS does not zoom |
| `.accent` | inherits | | | | Castoro italic, no tracking |
| `.numeral` | inherits | | | | Castoro, tabular lining figures, 0.04em |

### Tracking

Opened in two places: the wordmark (`--tracking-brand` 0.3em) and caps labels at 10 to 12 px (`--tracking-label` 0.12em, `--tracking-nav` 0.14em). Castoro Titling at display sizes takes 0.02em. Body, editorial serif and Arabic are never tracked; Ounass tokenises exactly this split (`ANTI_GENERIC §2.4`, `§3.2`).

### Arabic

- `[dir="rtl"]` sets Amiri at 16 px, line-height 1.8 (about 1.07 times the Latin; Arabic reads smaller at equal nominal size, `ANTI_GENERIC §3.4`, `MOBILE_UX §6`).
- Headings and `.display-*` switch to Noto Kufi at line-height 1.45, no uppercase, no tracking.
- `.btn-*`, `.caps-*`, `.eyebrow`, `.field-label` and `.nav-link` drop tracking and uppercase and grow a step (caps 12 / 13 / 14 px, buttons 13 px, labels 12 px).
- Real weights only: Amiri 700, Noto Kufi 500. The grid mirrors through logical properties; photography does not.
- `.font-latin` keeps Jost at 0.94em inside Arabic for prices and sizes; `.font-latin-display` keeps the wordmark in Castoro Titling.

### Numerals

Western digits in both languages, as Ounass Qatar does (`LUXURY §2.3`): `QAR 1,250` in English, `1,250 ر.ق` in Arabic, no decimals on whole amounts. `tabular-nums lining-nums` is set on `body`.

## 3. Colour

Three brand colours in the proportion 70 / 20 / 10, each with one job.

- **Green is the surface.** `green` #1F3F34 (Pantone 5535 C) for the primary button, footer and campaign band; `green-deep` hover, `green-soft` tinted dark surfaces, `green-mist` selection and light tints.
- **Bordeaux is a state.** `bordeaux` #6B2131 (Pantone 7421 C) for link and navigation hover, "Sold out", "Only a few left", form errors, danger toasts. Never a fill behind content.
- **Gold is a mark.** `gold` #C2A062 on the wordmark on green, the seal and the tissue. Not a fill, a rule or a button. `gold-ink` #7F6230 for the rare gold word on ivory (4.5:1); `gold-soft` for the wordmark on Bordeaux.

Neutrals are digital additions: `ivory` #F7F3EC canvas, `ivory-deep` placeholders and skeletons, `white` for fields; `marble` and `travertine` remain as flat tints. Text is `ink` #1E1E1C, never pure black (`LUXURY §3`, Colour), `stone` #655F57 for secondary text at 5:1, `line` #DDD5C6 for every hairline. Semantic: `success`, `warning`, `danger`, `info`.

Contrast: ink and stone on ivory and white; ivory on green; Bordeaux text at 12 px or above. Focus is a 1 px green outline offset 3 px.

## 4. Layout

- **Container.** `.container-edel`: 1440 px, gutters 1.25 rem on phones, 2 rem from 640 px, 3 rem from 1024 px.
- **Grid.** Twelve columns at 1440 with a 1.5 rem gap. Splits are asymmetric: 5/7 for the campaign and packaging, 7/5 for the collections, 7 plus 4 with a spacer column on the product page, 4 plus 8 for service rows (`ANTI_GENERIC §2.3`).
- **Section rhythm.** `--spacing-section-sm` 4 rem for product rows, `--spacing-section` 6 rem for editorial, `--spacing-section-lg` 8 rem for a campaign story; weight sets the space (`ANTI_GENERIC §1`, layout).
- **Listing grid.** Two columns on phones with a 1 rem gap, three from 768 px, four from 1536 px; row gaps 2.5 to 3.5 rem (the study's extremes, `LUXURY §2.1` item 6, assume a larger catalogue).
- **Phone grid (390 px).** Two columns, 1.25 rem gutter, 1 rem gap. Rails align to the gutter and show 66 vw of the first card. The hero is 78 svh, never `100vh`.
- **Breakpoints.** xs 390, sm 640, md 768, lg 1024, xl 1280, 2xl 1536; sidebar layouts switch on at `lg`.
- **Radius and elevation.** 0 everywhere, `--radius-pill` on swatches, the arch mask for editorial imagery only. `--shadow-hairline` and `--shadow-card` are 4 % black; `--shadow-drawer` (6 % ring, 8 % cast) for sheets only; `--shadow-stage` for the packaging scene.

## 5. Components

| Component | File | States |
|---|---|---|
| `Button` | `src/components/ui/Button.tsx` | `primary` (green), `outline`, `outline-light` (on green), `ghost` (text, Bordeaux hover); `gold` and `bordeaux` still compile but render as primary. `href` renders a link; `loading`, `disabled` (50 %), `full`, sizes `sm`/`md`/`lg`. 48 px tall, 12 px tracked label. |
| `TextLink`, `.link-underline` | `ui/TextLink.tsx` | Hairline underline drawn on hover; tones green, gold (on green), ivory. |
| `Input`, `Textarea`, `Select`, `Checkbox`, `ChoiceCard` | `ui/Field.tsx` | Label above, hint, error (Bordeaux border, `role="alert"`), optional, required, disabled, `dir`. 48 px, hairline, green on focus. |
| `Drawer` | `ui/Drawer.tsx` | `side="start"` (menu, filters), `"end"` (bag), `"bottom"` (phone sheet with grabber and safe-area inset). Scroll lock, focus trap, Escape and Back close it. |
| `Dialog` | `ui/Dialog.tsx` | Centred modal, bottom-aligned on phones, same locking. |
| `Toaster`, `useToast` | `ui/Toast.tsx` | One at a time; `success`, `info`, `danger`; dismisses after 2.8 s. |
| `Skeleton`, `ProductCardSkeleton`, `EmptyState`, `ErrorState`, `Badge`, `Tooltip` | `ui/States.tsx` | Flat `ivory-deep` skeleton, no shimmer; states as a sentence and a link. |
| `QuantityStepper` | `ui/QuantityStepper.tsx` | 44 px targets on touch; ends disable at min and max; bag only. |
| `Accordion` | `ui/Accordion.tsx` | Hairline rows, one open, plus rotates to a cross; `defaultOpen` index or `null`. |
| `Breadcrumbs` | `ui/Breadcrumbs.tsx` | Full trail from `md`, parent link on phones; `light` on green. |
| `SectionHeading`, `Eyebrow`, `Price` | `ui/Typography.tsx` | Eyebrow, `display-lg`, optional lede; `Price` keeps Latin digits. |
| `PageHeader` | `src/components/editorial/PageHeader.tsx` | Crumbs, eyebrow, `display-lg`, body; `tone` ivory or green. |
| `LineItem`, `PriceSummary` | `src/components/commerce/` | Densities `sm` (drawer) and `md` (bag page); delivery `null` (note), `0` (free) or a fee; extra rows as children. |
| `ProductCard` | `src/features/products/components/ProductCard.tsx` | 3:4 photograph, name and price on one line, colour count as text, "New" and "Sold out" as 10 px labels, low stock in Bordeaux, second photograph on hover, quick view on pointer devices only. |
| `SizeSelector`, `ColorSelector` | `features/products/components/` | 44 by 48 px size buttons, selected green, out of stock struck, Bordeaux dot for one or two left. Swatches with the colour name written; a colour lacking the chosen size is struck. |
| `PurchasePanel` | `features/products/components/PurchasePanel.tsx` | Eyebrow, `display-md`, price, colour, size with guide link, one green button, wishlist as a text link, optional WhatsApp hand-off. On phones a `StickyBar` once the panel has passed; the size sheet rises if no size is chosen. |
| `Gallery` | `features/products/components/Gallery.tsx` | Phones: `SnapCarousel` with a "1 / 3" counter. Desktop: views stacked, first full width then two-up; click opens full height. Nothing zooms on hover. |
| `FilterSidebar`, `FilterDrawerButton`, `ActiveFilterChips`, `SortSelect` | `src/features/collections/components/FilterPanel.tsx` | Desktop sidebar; phone sheet with "Show N dresses"; applied filters as removable text. |
| `Header` | `src/components/layout/Header.tsx` | Sticky, hairline, 56 px phone and 72 px desktop, wordmark centred, text links with dropdowns, language as a word, bag count. |
| `MobileNav` | `layout/MobileNav.tsx` | Start drawer: shop links in 56 px rows, house links in caps below a hairline, language in the footer, no staggered motion. |
| `AnnouncementBar` | `layout/AnnouncementBar.tsx` | One line of 11 px caps on green. |
| `Footer`, `FooterGroup` | `layout/Footer.tsx` | Green, hairline-ruled twelve-column grid; groups collapse on phones; gold on the wordmark only. |
| `StickyBar` | `src/components/mobile/StickyBar.tsx` | The one fixed action a phone page may add; `when="hidden"` or `"passed"`; `suspended` while a keyboard is up. |
| `SnapCarousel` | `mobile/SnapCarousel.tsx` | Native scroll-snap, `peek`, `counter` (the rule) or `dots` (rails only). |
| `Hero`, `HomeSections` | `src/components/editorial/home/` | One photograph, one line, one link; then arrivals, collections 7/5, occasions, campaign 5/7, packaging 5/7, service rows. |

## 6. Phone rules

Evidence: `MOBILE_UX §2`, `§4`, `§6`, `§8`, `§9`; `MOBILE_AUDIT §1` to `§3`.

1. One sticky header: menu, wordmark, search, bag with count, language. No tab bar (`MOBILE_UX §9` item 1).
2. One sticky action per page, on the product page only, shown once the in-flow button has scrolled away; it replaces the panel and never carries a second size control (`§9` item 4).
3. Anything modal on desktop is a bottom sheet: `Drawer side="bottom"` with a grabber, `max-h-[88svh]`, safe-area padding, Back to close (`§9` items 7 and 13).
4. Targets: 44 px minimum for rows, icons and buttons; size buttons 48 px with 8 px gaps (`§6`, `§9` item 10).
5. Galleries show a counter, not dots (`§4`, `§9` item 11); rails may use dots as a secondary cue.
6. Body 15 px, meta 13 px, H1 28 px, labels 11 px; Arabic body 16 px at 1.8; inputs 16 px.
7. Cards are a photograph, a name and a price; no pills, discs or dot rows (`§8` item 4, `MOBILE_AUDIT §3` item 4).
8. The home page is a hero and five short sections (`§9` item 5).
9. `env(safe-area-inset-bottom)` on every fixed element, `svh` heights, never `maximum-scale=1` (`§9` item 16); hover-only affordances hidden under `@media (hover: none)`.

## 7. Motion

Three set pieces carry the house's interaction; everything else is quiet.

- **The hero, in the round** (`src/components/editorial/home/HeroStory.tsx`, styles under "Hero story" in `globals.css`). A 230 svh scroll stage in three acts, after the owner's reference (`docs/research/INTERACTION_3D_RESEARCH.md`): 01 the photograph at rest with the title and one button; 02 the title steps aside and the gown turns on its form, front to profile to back, on a WebGL plane that dissolves one photograph into the next over a short band of scroll so the stage always rests on a photograph; a drag turns it by hand; 03 four collection callouts settle around the gown with a finale line, each a link. Persistent: stage index 01 to 03, a pause button for idle motion, the primary button, the view labels and a hairline progress rule. Reduced motion: the poster, copy and controls, no stage. No WebGL: the poster with the acts in CSS. three.js loads on idle, never before the LCP image. Phones use portrait crops of the same three views.
- **The collection ring** (`CollectionRing.tsx`): eight dresses on a 3D ring that turns slowly, pauses on hover, drags, and only runs while on screen.
- **The green box** (`src/components/three/PackagingExperience.tsx`): the scroll-driven 3D reveal of the packaging, with a layered CSS fallback on small or weak devices.

Everything else:
- Feedback (hover colour, borders): `--duration-fast` 150 ms, `--ease-soft`. Drawers and sheets: 300 to 350 ms, `--ease-luxe`, transform and opacity only.
- Scroll-driven CSS (`.sd-rise`, `.sd-clip`, `.sd-photo`, `animation-timeline: view()`): a 12 px rise, a bottom-edge reveal of photographs, a 5 % drift of a photograph inside its frame. Browsers without the feature see the resting state.
- Pointer-only touches on fine pointers (`src/components/motion/Pointer.tsx`): `[data-magnetic]` controls lean up to 6 px toward the pointer; `[data-cursor]` photographs show a word in place of the arrow.
- Page heroes (shop, category, about): one photograph drifting under the title.
- Product gallery: a magnifying lens follows the pointer on desktop; nothing scales on hover.
- Nothing loops; `prefers-reduced-motion: reduce` removes motion rather than slowing it (`ANTI_GENERIC §2.5`).

## 8. Copy rules

Summarised from `ANTI_GENERIC §4`, which holds the full banned list and rewritten examples.

- The garment is the subject. One to three sentences of 12 to 25 words: origin and fabric, silhouette and length, one construction detail, fit note, model line; then bullets for fibre, lining, closure, care, code, made in.
- Headlines are six words or fewer and name a thing: a fabric, a colour, a place, an occasion.
- Buttons are verbs in sentence case: "Add to bag", "Book a fitting". Not "Explore" or "Learn more".
- Banned: the filler verbs and adjectives in `§4`, three adjectives in a row, "not just X but Y", false ranges, Title Case, exclamation marks, emoji, em-dash chains, rhetorical questions, round-number proof.
- Arabic is written, not translated, in the same order with the same measurements. Prices read `QAR 1,250`; "Bag", not "Cart".

## 9. Imagery rules

From `ANTI_GENERIC §5` and `LUXURY §2.1` item 7.

- Every product image is 3:4 (960 × 1280 or larger). Campaign full-bleeds may be wider; a grid never mixes ratios.
- One background across the catalogue: the boutique-mannequin shoot (the gown on its form in the boutique, commit `80a4cad`), same room, same light, hem in frame, in the order front, profile, back, details. A replacement shoot keeps one tone and one order.
- Five to seven views per dress in the same order on every page; height and size shown are recorded.
- Renders must pass the Zalando reject list (skin, hands, reflections, shadows) and give way to photography before launch; the two campaign renders on green are the only colour-field images.
- `next/image` with `sizes`; hero and first product image eager with `fetchpriority="high"`, the rest lazy, in aspect-ratio boxes.

## 10. Figma library

File "LA EDEL Design System": https://www.figma.com/design/aDJrBaW043WFd3dCPOn778. The account is on a Figma Starter plan, so the file has three pages (**Foundations**, **Components**, **Screens**) and one variable mode.

Built on 1 December 2026 and checked by screenshot:

- Variables: `Primitives` (20 colours, hidden from pickers), `Colour` (23 semantic aliases: surface, text, border, action, icon) and `Spacing` (space/1 to space/32 on a 4 px base, radius/none and radius/pill), each with WEB code syntax pointing at the CSS custom property in `src/styles/tokens.css`.
- Text styles (20): Display XL/LG/MD/SM and the phone sizes in Castoro Titling, Serif lede/body/italic in Castoro, Body and Label styles in Jost, Arabic body in Amiri and Arabic heading in Amiri Bold (Noto Kufi Arabic is not installed in this Figma account; the code uses it).
- Foundations page: Colour swatches bound to the variables, a type specimen in both languages, the spacing scale with the 1440/12 and 390/2 grids, and the written rules.
- Components page: Button (4 styles × 3 states, 48 px, variable-bound), Field (4 states with label and hint) and Product card (default, sold out, new) with text properties.

Not yet built, because the plan's MCP tool-call quota was reached mid-session: Header, Bottom sheet, Sticky action bar, Hairline row, Accordion row, Price and label chips, and the Screens page (four phone frames, two desktop frames). The state ledger with every node and variable ID, and the ready-to-run Header script, are kept in the session scratchpad under `figma-ds-state.json` and `figma-next-header.js`; the remaining sets follow the same pattern (fonts, variables by ID, `combineAsVariants`, text properties, grid). Until then, `/en/design-system` is the complete rendered reference.

## 11. What was retired and why

| Retired | Replaced by | Why |
|---|---|---|
| Cormorant Garamond italic, `--font-accent` | Castoro italic (`.accent`) | Four Latin faces broke the two-to-three ceiling (`ANTI_GENERIC §2.1`, `§3.2`). |
| Gold rules, `GoldRule`, `.gold-line-draw` | `.rule` in `line` | Decoration with no information (`MOBILE_UX §9` item 15); gold is a mark. |
| Gold and Bordeaux buttons | `btn-primary`, `btn-outline` | One accent for state only (`ANTI_GENERIC §2.4`). |
| Monogram watermark, chapter marks | Eyebrow, title, optional line | A 10,600 px home page (`MOBILE_AUDIT §1`); the brand-template tell (`MOBILE_UX §8` item 11). |
| Marble and linen textures, tissue surfaces, gold frame | Flat ivory and green | Effect-led identity (`ANTI_GENERIC §2.1`). |
| Marquee, `.word-rise`, staggered menu motion | None | Motion that communicates nothing (`ANTI_GENERIC §1`, motion). |
| Hero planes, `HeroDepth`, hero zoom | The scroll stage in the round (§7) | Pointer-driven depth planes read as a template effect; the turn is the subject itself. |
| Splash entrance, `BrandEntrance`, loader curtain | Pages render at once | Feedback under a second is noise (`MOBILE_UX §7`). |
| Phone tab bar | One header, `StickyBar` where needed | A 636 px letterbox (`MOBILE_AUDIT §1`); no peer uses one (`MOBILE_UX §2`). |
| Collection ring (first version) | The ring returns as one of three set pieces (§7), without gold frames | Kept at the owner's request as the interactive moment between new arrivals and the collections. |
| Card pills, discs and colour dots; product-page stepper and "Buy now" | 10 px label, colour count as text; one button | Four signals per card, five stacked controls (`MOBILE_UX §8` item 4, `MOBILE_AUDIT §1`). |
| Shimmer, breathe, 500 to 1400 ms durations | Flat skeleton; 150 / 300 / 600 ms | Feedback 100 to 200 ms, reveals 500 to 700 (`ANTI_GENERIC §2.5`). |
| Tracking at 0.18 to 0.22em | 0.12em and 0.14em | Luxury tracking is 0.5 to 2 px (`LUXURY §3`, Type). |
| 16 px desktop body | 14 px desktop, 15 px phone | 12 to 14 px measured on four sites (`LUXURY §2.1` item 1). |

Retired selectors stay in `globals.css` as inert rules; delete them once nothing references them.

## 12. Reviewer checklist

Adapted from `ANTI_GENERIC §6`. Run on every page; any yes in A blocks the merge.

**A. Hard tells**

- [ ] A gradient beyond the hero's text scrim; a glow; a blur panel; a texture or watermark
- [ ] Three equal cards with icons; a centred hero stack; the same radius on everything
- [ ] Castoro Titling under 20 px or in sentences; Jost as display; a fourth Latin face
- [ ] Title Case; tracked body; all-caps paragraphs; tracked or uppercased Arabic
- [ ] A banned word from `§4`; three adjectives; "not just… but"; an exclamation mark; an emoji
- [ ] Placeholder names, round-number statistics, lorem; fade-up on every section; anything that loops; feedback over 200 ms; a parallax
- [ ] Mixed ratios in one grid; a second background tone; render artefacts
- [ ] A gold fill, rule or button; Bordeaux as decoration
- [ ] A second fixed layer on a phone page; a tab bar; a size control in a sticky bar

**B. House standards**

- [ ] Three Latin faces at most; serif light at display sizes; Jost for interface
- [ ] Caps labels at 10 to 12 px only; tabular numerals; hairlines in `line`; shadows 4 % or under
- [ ] Asymmetric splits; spacing scaled by weight; no card chrome around products
- [ ] Bordeaux for state, green as surface, gold on the wordmark and seal only
- [ ] Copy in the order fabric, cut, detail, fit, model line, then the bullets
- [ ] Arabic: Amiri for paragraphs, Noto Kufi for headings, 16 px at 1.8, no tracking, real weights, written not translated
- [ ] 3:4 images, one background, five to seven views in one order
- [ ] 44 px targets, 48 px buttons and fields, 16 px inputs on phones, counter not dots
- [ ] Reduced motion removes motion; the hero cross-fade stops on choice
- [ ] Buttons are verbs; strings from `src/messages/*` in both languages with the same shape
- [ ] The token exists before the value is used; no raw hex, `rgba()` or pixel z-index in a component
- [ ] The state is shown on `/design-system` before it ships
