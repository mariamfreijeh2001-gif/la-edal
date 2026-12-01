# LA EDEL — Motion Guidelines

> **Revised (1 December 2026).** Durations are now 150 ms for feedback and 600 ms for reveals, nothing loops, images do not scale on hover, and the splash entrance, marquee and staggered menu were retired. Three set pieces carry the interaction: the hero scroll stage in the round, the collection ring and the 3D packaging reveal (`docs/DESIGN_SYSTEM.md` §7). Where this document and the design system differ, the design system wins.

Motion in this site is editorial: it reveals, it does not decorate. One animation library would be a dependency we do not need; everything is CSS transitions/keyframes plus two small IntersectionObserver/rAF helpers, and three.js for the packaging scene only.

## Principles

1. **Slow and eased.** Default easing `--ease-luxe` cubic-bezier(.22,1,.36,1); durations 500 ms (interface), 900 ms (reveals), 1400 ms (image reveals and hero zoom). Nothing bounces.
2. **Triggered by intent or scroll, never on a timer** (the entrance curtain and the marquee are the two exceptions, both finite or pausable).
3. **Content first.** Text is in the DOM and readable before any animation; reveals only change opacity/transform and never hide content from assistive technology.
4. **Reduced motion is a first-class path.** `prefers-reduced-motion: reduce` disables reveals, parallax, marquee, hero depth, the entrance curtain and switches the 3D packaging scene to the static CSS reveal.
5. **No layout shift.** Animated elements are `transform`/`opacity` only; page-enter uses `animation-fill-mode: backwards` so fixed children are never trapped in a transformed ancestor.

## Inventory

| Moment | Implementation | Fallback |
|---|---|---|
| Entrance (once per session) | `BrandEntrance`: ivory curtain, monogram scales in, gold rule draws, wordmark; curtain lifts at 0.9 s, gone by 1.6 s. Inline script sets `data-entrance` before paint so there is no flash; `sessionStorage` remembers. Pointer events pass through; nothing blocks hydration or LCP measurement beyond the overlay itself. | Skipped under reduced motion or when storage is unavailable after the first view |
| Route change | `template.tsx` fade-up 600 ms | `motion-reduce:animate-none` |
| Scroll reveals | `Reveal` / `ImageReveal` (IntersectionObserver adds `.is-visible`; staggered via `delay`) | visible immediately |
| Hero | `HeroDepth` pointer-driven planes (`--mx/--my`), `HeroFrames` 3-view cross-fade on ≥ 768 px, word-rise headline | static first frame |
| Collection ring | `CollectionRing` 3D CSS ring, drag/scroll rotation handled outside React with rAF | static row |
| Marquees | CSS `marquee-track`, pause on hover | hidden under reduced motion |
| Packaging reveal | `PackagingExperience` 340 vh sticky section; `PackagingScene` (R3F) driven by scroll progress: arrival → light on wordmark → band released → lid → tissue and seal → card → CTA. Dynamic import gated by an IntersectionObserver at 600 px, WebGL check, `hardwareConcurrency`, viewport ≥ 640 px. | `PackagingReveal` (CSS 3D box, tap/hover to open) |
| Product | gallery cross-fade, zoom lightbox, add-to-bag label swap, toast | instant |
| Drawers and dialogs | CSS transitions, stay mounted to animate closed; focus trap, scroll lock, Escape | instant |
| Loading | `MonogramLoader` breathing monogram for Suspense boundaries | static monogram |

## Performance budget

- 3D bundle (three + R3F + drei) loads only near the reveal section and never on reduced motion or small screens.
- All scroll handlers are passive and coalesced with `requestAnimationFrame`.
- Target Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 on a mid-range Android profile; verify with `npm run build && npx lighthouse http://localhost:3000/en --preset=desktop` and the mobile default.

## Adding motion

Ask: does it reveal something or help the customer understand state? If not, leave it out. Then: CSS first; reduced-motion path; transform/opacity only; test in Arabic (logical directions) and on a 390 px viewport.
