# LA EDEL — Design System

The system has one source of truth for tokens (`src/styles/tokens.css`, read by Tailwind v4 as `@theme`), one place for shared CSS components (`src/app/globals.css`), and React primitives under `src/components/ui`, `src/components/commerce`, `src/components/motion` and `src/components/three`. The internal preview page at `/en/design-system` (and `/ar/design-system`, `noindex`) renders every primitive in every state and is the reference when something looks off.

## 1. Principles

- **Quiet luxury, Italian register.** Hairlines, arches, marble and travertine surfaces, Cormorant italic accents. No rounded cards, gradients used only as photographic vignettes, no glassmorphism, no heavy shadows.
- **Three colours in proportion.** Edel Green ~70 %, Bordeaux ~20 %, Gold ~10 %. Gold is an accent: hairlines, numerals, the seal, small labels. Never fill large areas with gold.
- **Rectilinear.** `--radius-none` everywhere except pills (swatches, avatars) and the arch mask (`.arch`, `.arch-sm`).
- **Bilingual by construction.** Every component takes strings from the dictionaries, uses logical properties (`ms-`, `pe-`, `start-`, `end-`) and the `.caps-*` utilities, which drop letter-spacing in Arabic.
- **Motion is editorial.** Slow, eased (`--ease-luxe`), triggered by scroll or intent, and always has a reduced-motion path. See `MOTION_GUIDELINES.md`.

## 2. Tokens (`src/styles/tokens.css`)

### Colour

| Token | Hex | Role |
|---|---|---|
| `green` | #1F3F34 | Edel Green, primary surfaces and type (Pantone 5535 C) |
| `green-deep` / `green-soft` / `green-mist` | #16302A / #2A5245 / #E9EEEB | Depth, hover, tinted backgrounds |
| `bordeaux` | #6B2131 | Secondary, velvet band, danger-adjacent emphasis (Pantone 7421 C) |
| `bordeaux-deep` / `bordeaux-soft` | #521826 / #8A3A4B | |
| `gold` | #C2A062 | Accent on dark surfaces; hairlines, numerals |
| `gold-soft` / `gold-deep` | #D9C293 / #A98849 | Gold on green; pressed gold |
| `gold-ink` | #7F6230 | Gold for small text on ivory (≥ 4.5:1) |
| `ivory` / `ivory-deep` / `ivory-dark` | #F7F3EC / #EFE9DF / #E5DDCF | Canvas, alternating sections, borders |
| `marble` / `travertine` | #F4EFE6 / #E9E1D3 | Textured section surfaces |
| `ink` / `stone` / `line` | #1E1E1C / #655F57 / #DDD5C6 | Body text, secondary text (≥ 5:1), hairlines |
| `success` / `warning` / `danger` / `info` | #2F6B4F / #A98849 / #8A2B3A / #2A5245 | Semantic states |

Contrast rules: body text is `ink` or `stone` on ivory; small gold text on light surfaces must use `gold-ink`; on green use `gold-soft` or `ivory/80`.

### Typography

| Role | Font | Utility |
|---|---|---|
| Display, wordmark, headings | Castoro Titling (self-hosted) | `font-display`, `.display-xl/lg/md` |
| Body, UI | Jost 300/400/500 | `font-body` (default) |
| Arabic | Amiri (loaded when `lang="ar"`) | `font-arabic`, applied by `[dir=rtl]` rules, `--leading-arabic: 1.85` |
| Accent (italic captions, numerals) | Cormorant Garamond Italic | `.accent`, `.numeral` |
| Latin digits in Arabic | Jost | `.font-latin` on every price and quantity |

Scale: `text-2xs` (10 px hairline labels) through `text-8xl`; tracking tokens `brand 0.3em`, `eyebrow 0.22em`, `nav 0.2em`, `label 0.18em`. The `.caps-xs/.caps-sm/.caps-md` utilities set uppercase + tracking in Latin and reset both in RTL.

### Layout, borders, elevation, z-index, motion

| Group | Tokens |
|---|---|
| Container | `container-edel` 1440 px, gutter 1.25 rem; `.container-edel` utility |
| Breakpoints | xs 390 · sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536 |
| Section rhythm | `spacing-section` 5 rem, `spacing-section-lg` 7 rem (`py-20 lg:py-28` in practice) |
| Radius | `none` (default), `hairline` 1 px, `pill` 999 px |
| Shadows | `shadow-card` (floating stamps), `shadow-drawer`, `shadow-stage` (3D stage only) |
| Z-index | header 40 · drawer 50 · modal 50 · lightbox 60 · loader/entrance 100 |
| Easing | `ease-luxe` cubic-bezier(.22,1,.36,1), `ease-soft` |
| Durations | fast 200 ms · base 500 ms · slow 900 ms · cinematic 1400 ms |
| Keyframes | fade-up, fade-in, shimmer, hero-zoom, breathe, entrance-mark/rule/lift |

## 3. CSS components (`src/app/globals.css`)

Buttons `.btn-primary` (green), `.btn-gold`, `.btn-bordeaux`, `.btn-outline`, `.btn-outline-light`, `.btn-ghost`; text `.eyebrow`, `.lede`, `.display-*`, `.caps-*`, `.accent`, `.numeral`, `.link-underline`, `.nav-link`; surfaces `.texture-marble`, `.texture-linen`, `.tissue-pattern`, `.card-surface`, `.gold-frame`, `.gold-rule`, `.gold-line-draw`, `.arch`, `.arch-sm`, `.watermark`; forms `.field`, `.field-label`; overlays `.drawer-backdrop`, `.drawer-panel`, `.fade-overlay`; motion `.reveal`, `.reveal-img`, `.word-rise`, `.marquee`, `.float-stamp`, `.hero-3d` planes, `.entrance`; brand `.wordmark`, `.monogram` (CSS masks of the original vectors; take `currentColor`).

## 4. React primitives

| Component | File | States covered |
|---|---|---|
| `Button` | `ui/Button.tsx` | variants primary/gold/bordeaux/outline/outline-light/ghost · `href` renders a Link · `loading` · `disabled` · `full` |
| `TextLink` | `ui/TextLink.tsx` | underline draw on hover, external |
| `Input`, `Textarea`, `Select`, `Checkbox`, `ChoiceCard` | `ui/Field.tsx` | label, optional, hint, error (`aria-describedby`), required, `dir` override, selected/disabled cards |
| `Drawer` | `ui/Drawer.tsx` | logical side, scroll lock, Escape, focus trap, footer slot |
| `Dialog` | `ui/Dialog.tsx` | centred/bottom-sheet on mobile, scroll lock, Escape, focus trap |
| `Toaster` + `useToast` | `ui/Toast.tsx` | polite live region, auto-dismiss |
| `Skeleton`, `ProductCardSkeleton`, `EmptyState`, `ErrorState`, `Badge`, `Tooltip` | `ui/States.tsx` | loading, empty, error, tones |
| `QuantityStepper` | `ui/QuantityStepper.tsx` | min/max, sizes |
| `SectionHeading`, `Price`, `GoldRule`, `Eyebrow` | `ui/Typography.tsx` | light/dark tone, Latin-digit prices |
| `Breadcrumbs`, `Accordion`, `PageHeader` | `ui/`, `editorial/` | light variant, default-open |
| `LineItem`, `PriceSummary` | `commerce/` | bag/checkout/order densities, free shipping, "calculated at checkout" |
| `ProductCard`, `QuickView`, `SizeSelector`, `ColorSelector`, `Gallery`, `WishlistButton`, `WhatArrives` | `features/products`, `features/wishlist` | in stock / low stock / sold out, colour×size interplay, zoom, labelled wishlist |
| `Header`, `MobileNav`, `SearchOverlay`, `Footer`, `AnnouncementBar` | `layout/` | mega menu, drawer nav, live search |
| `Reveal`, `ImageReveal`, `Parallax`, `HeroDepth` | `motion/` | IntersectionObserver reveals, rAF parallax, pointer depth |
| `PackagingExperience`, `PackagingScene`, `PackagingReveal` | `three/`, `editorial/` | scroll-driven 3D, CSS fallback |
| `BrandEntrance`, `MonogramLoader`, `Wordmark`, `Monogram` | `brand/` | once-per-session entrance, route loading, logo masks |

## 5. Mobile system (phones, below `lg`)

The phone experience is designed as its own product, app-like, and may differ from desktop wherever that serves one-thumb use (study and page specs: `docs/MOBILE_STUDY.md`).

| Element | Component | Behaviour |
|---|---|---|
| Tab bar | `components/mobile/TabBar` | Home · Shop · Search · Wishlist · Bag; fixed, 56 px + safe-area inset; hidden from `lg` and on checkout/confirmation. The header keeps only menu, wordmark and language. |
| Bottom sheet | `ui/Drawer side="bottom"` | Gold hairline handle, `max-h-[88svh]`, safe-area padding, focus trap and scroll lock. Used for size (with colour), filters, and anything that would be a modal on desktop. |
| Sticky action bar | `components/mobile/StickyBar` | Duplicates the primary in-flow action once it is off screen: product (size + add to bag), bag (checkout), checkout (total + place order, replaces the tab bar). |
| Snap rail | `components/mobile/SnapCarousel` | Scroll-snap, momentum, dots. Product gallery on phones; home rails for collections, the latest edit and details. |
| Listing toolbar | `features/collections` | Sticky under the header; count · Filters · Sort; applied filters as removable chips. |
| Footer | `layout/FooterGroup` | Link groups collapse on phones, always open from `sm`. |

Rules: 44 × 44 px targets (swatches, chips, dots, tab items, sheet buttons); `svh` for viewport heights; `viewport-fit=cover` with `env(safe-area-inset-bottom)` on every fixed element; hover-only affordances hidden under `@media (hover: none)`; Arabic body 17 px and no tracking; rails align to the 20 px gutter and peek the next item; one sticky commerce action per page.

## 6. Rules for new work

1. Add a token before you add a value. No raw hex, `rgba()` or pixel z-index in components.
2. Prefer a primitive over markup. If a primitive is missing a state, add the state there and show it on `/design-system`.
3. Strings come from `src/messages/*`; both dictionaries must keep the same shape (`Dictionary = Widen<typeof en>` enforces it).
4. Every interactive element: visible focus (`focus-visible:outline-gold`), 44 px touch target on mobile, logical properties for RTL.
5. Images: `next/image` with `sizes`; 3:4 for products, arches only on editorial imagery.
