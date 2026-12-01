# Interaction, motion and 3D on luxury fashion sites — research for LA EDEL

*Written 1 December 2026. Scope: what the best-regarded luxury and fashion sites of 2024–2026 actually do with heroes, product views, scroll storytelling, 3D and micro-interactions, and which of it suits a dress house in Doha. Method: web search, award-site listings, and direct reads of the HTML of the houses the cloud session could reach (Khaite, The Row, Zimmermann, Chanel). Pages that could not be loaded are listed at the end; claims that rest on second-hand summaries are marked "(via search)".*

LA EDEL already ships Next 15, React 19, three.js 0.187 and React Three Fiber 9 with a scroll-driven packaging scene and a CSS fallback (`src/components/three/PackagingExperience.tsx`). The recommendations below assume that stack and add nothing heavier than one animation library.

---

## 1. Heroes

**What the houses do.** Among the sites read directly, every hero is media first and copy second:

- **Khaite** (khaite.com): a full-bleed `<video playsinline autoplay loop muted preload="metadata" poster>` slideshow with separate desktop and mobile files, a `data-parallax-cover` attribute on the media, and GSAP + ScrollTrigger + Barba.js (page transitions) + Swiper loaded site-wide. Text sits bottom-left in small caps over the image.
- **The Row** (therow.com): one still photograph (`hero__media-picture`) with a centred overlay and a single link. No video, no motion library, jQuery only.
- **Zimmermann** (zimmermann.com): Plyr-driven autoplay video in a 9:16 crop on phones and 16:9 on desktop, `data-enable-parallax` / `data-parallax-speed` on editorial blocks, and a "scroll" cue under the hero.
- **Chanel** (chanel.com/us/fashion): no third-party motion library detectable; a bundled in-house app, full-width imagery, no decorative motion.

Award-site heroes go further: Cartier's *Watches & Wonders 2025* by Immersive Garden is six WebGL "alcoves" (Three.js, Blender assets, GSAP, Lenis, Web Audio; the studio "60fps" is credited for performance) and the *Fabulous World of Dior* is a scroll-driven WebGL journey (tagged scroll / webgl / 3d). Both are **campaign microsites**, not the brand's storefront. Hermès' January 2026 homepage, by contrast, is hand illustration by Lina Merad with small animated creatures in menus and transitions: playful, but drawn, not rendered.

**Patterns, with how and verdict**

| Technique | What moves / user control | How | LA EDEL |
|---|---|---|---|
| Full-bleed looping video, 6–12 s, muted, poster first | Nothing user-controlled; one slow pan or a model turning | `<video autoplay muted loop playsinline preload="metadata" poster>`, separate 9:16 file under 2 MB for phones, image fallback when autoplay is refused (Shopify perf guidance, web.dev) | **Use** for the home hero only — a dress moving says more than any 3D |
| Still photograph with a 500–700 ms clip-path or opacity reveal on load | A single reveal, then rest | CSS `@keyframes` on `clip-path: inset()`; `animation-timeline` not needed | **Use** on every page hero (collections, product, about, policies) |
| Scroll-scrubbed frame sequence (Apple, Rolex "Commitment" watch) | Scroll drives the turn; 80–160 frames drawn to a `<canvas>` inside a sticky section ~400–500 vh tall | GSAP ScrollTrigger `scrub: 0.5–1` or a plain `IntersectionObserver` + rAF; pre-decoded AVIF/WebP frames | **Use sparingly** — one place (the packaging story already does this in 3D); never as the first hero |
| WebGL / 3D hero (Cartier, Dior microsites, Loro Piana at Harrods) | Drag or scroll through a scene | Three.js / R3F, Blender assets, Lenis for scroll | **Avoid** on the storefront; it is a campaign device and the "demo" signal |
| Hover-to-reveal split hero (Dior, older) | Hovering a half widens it | CSS `flex-grow` transition | **Avoid** — no equivalent on phones |

**Durations and easings observed or recommended.** Scrubbed timelines use `ease: "none"` with 0.5–1 s of scrub smoothing (GSAP forums *via search*); one-shot reveals sit at 500–700 ms with a long ease-out (the house rule already in `ANTI_GENERIC_DESIGN_RESEARCH.md` §3: `cubic-bezier(0.2, 0.6, 0.2, 1)`); UI feedback 120–200 ms. Text on heroes is small, set bottom-left or centred low, never animated word-by-word on the storefronts read.

## 2. The product "in the round"

- **360° spin viewers.** Vendor consensus is 36 frames (10°) for ordinary goods and 72 frames (5°) for items buyers study closely; 24 is the floor. Lazy-load the set, show a "drag to rotate" hint that disappears after first use, test on iOS Safari. Spin viewers are standard for watches and shoes; among dress houses they are rare — gowns on a turntable look like a catalogue. Baymard's apparel research instead asks for **5–15 photographs per item**, with **autoplaying video among the thumbnails** well received because movement shows how fabric falls. *How:* frame sequence + pointer drag mapping ΔX to frame index; or simply a 4–6 s runway/turn video as gallery item two. **Verdict: avoid the spin viewer; use a short turn video.**
- **WebGL displacement cross-fades** (Codrops "WebGL distortion hover", 2018; still the reference). A grayscale map warps image A into B on hover; a reduced-motion fallback is a plain cross-fade. Used by agency portfolios far more than by houses; none of the four storefronts read uses one. **Avoid** — it reads as studio, not house.
- **Hover magnifier / zoom.** Gucci's product page is Baymard's example for video and 360 views (page paywalled, details not readable). The Row and Khaite use click-to-zoom on a full-height stacked gallery. *How:* CSS `transform: scale()` on a pointer-following origin, or a full-screen zoom layer. **Use** (click/tap to open the detail layer; hover-follow zoom on desktop only).
- **Drag-to-turn galleries / WebGL image rings** (Codrops "WebGL Image Ring" May 2025, "On-Scroll 3D Carousel" May 2025, R3F "scroll-driven image tube"). Fine for a lookbook, not for a product grid. **Use sparingly** at most as a collection lookbook on desktop, with a plain horizontal scroller on phones.

## 3. Scroll-driven storytelling

| Technique | How | Notes | LA EDEL |
|---|---|---|---|
| Pinned section with scrubbed media | GSAP ScrollTrigger `pin: true, scrub: 1`; or `position: sticky` + progress from `IntersectionObserver` | Already how `PackagingExperience` works | **Use** once per page at most |
| Clip-path reveals as sections enter | CSS `animation-timeline: view()` with `animation-range: entry 0% entry 40%`; JS fallback | Chrome/Edge 115+, Safari 26 ships it; Firefox behind a flag (Chrome docs, WebKit blog, caniuse *via search*) — progressive enhancement is mandatory | **Use** |
| Parallax depth on photographs | `data-parallax-speed` style transforms (Zimmermann, Khaite cover) at 5–10 % of scroll | One per page; reduced-motion disables | **Use sparingly** |
| Smooth scroll (Lenis) | `lenis` ~3 kB; GSAP ticker drives `lenis.raf`; breaks CSS scroll-snap and iframes | Used on Cartier W&W, Trionn and most Awwwards winners; **not** on Khaite, The Row, Zimmermann or Chanel storefronts | **Avoid** on the storefront — hijacked inertia is the clearest "Awwwards look" tell and it fights the phone |
| Horizontal pinned scroll | ScrollTrigger with `ease: none` | Common on agency sites | **Avoid** |

CSS scroll-driven animations versus GSAP: CSS runs off the main thread and needs no bundle, but cannot pin, snap or coordinate a timeline; GSAP ScrollTrigger (~30 kB with core) does all three and is what Khaite ships. Recommendation: CSS `view()` for reveals and parallax, GSAP only if the packaging section needs a timeline the current progress value cannot express.

## 4. 3D in commerce

Real houses use three.js on **experiences**, not on product pages: Cartier (Three.js + Blender + GSAP + Lenis), Loro Piana *Workshop of Wonders* (MONOGRID, WebGL storytelling plus a QR treasure hunt, Awwwards Honorable Mention Dec 2024), Dolce & Gabbana *Velvet* beauty-tools experience (MONOGRID, Site of the Day Aug 2025; gallery, quiz and mouse-trail elements, no 3D tag), Moncler *City of Genius* (R/GA, virtual skyline), Zegna *Born in Oasi Zegna* (Media.Monks, April 2024; mechanics unconfirmed). Chanel *Factory 5* was fully real-time 3D (*via search*). Configurators appear in watches, eyewear and sneakers, not gowns.

**Performance budgets** (practitioner figures, not standards): ~100 k triangles and 30–60 fps on phones, 50 k on low-end; lower `dpr` to 1–1.5 on mobile, `frameloop="demand"` when nothing animates, disable antialiasing, Draco-compress meshes, handle `webglcontextlost`, and ship a 2D fallback so nobody loses content. The existing `PackagingExperience` already loads three.js lazily, checks WebGL, and swaps to `PackagingReveal` on reduced motion or small devices — that is the right shape. Keep the scene procedural (no HDRI download) as it is now.

**Verdict:** one 3D moment (the box), scroll-driven, with the CSS fallback kept first-class. No product configurator, no 3D carousel, no WebGL hero.

## 5. Micro-interactions

| Interaction | How | Who uses it | LA EDEL |
|---|---|---|---|
| Magnetic buttons | pointer-move → `transform: translate()` with spring | Agency sites; Framer sells it as "the hallmark of high-end web design" | **Avoid** |
| Custom cursor with "View" / "Drag" label | `pointer-events: none` div following `mousemove` | Awwwards staple; a Hacker News critique notes cursor replacement and scrolljacking appear on "well over half" of Awwwards sites and are "rare on the web at large" | **Avoid** (a native `cursor: zoom-in` on gallery images is enough) |
| Header hides on scroll down, returns on scroll up | 2–4 px threshold, `transform: translateY(-100%)` 200 ms | Common on fashion storefronts; keeps a 44 px bar off the phone | **Use** |
| Product card second image on hover | second `<img>` layered, opacity 300 ms; phones show dots/arrows | Baymard: 1–2 extra images are not enough; show 3+ per card and signal it visibly on mobile | **Use**, with a swipeable 3-image card on phones |
| Page transitions (Barba.js on Khaite, Zimmermann) | fade/clip 300–400 ms between routes | Shopify houses | **Use sparingly** — Next's View Transitions API is enough; no curtain wipes |
| Marquee / ticker | CSS `@keyframes translateX` | Streetwear and One-Page-Love roundups, not houses | **Avoid** |
| Video pause control, `prefers-reduced-motion` | `@media (prefers-reduced-motion: reduce)` removes, not slows | Required by the house checklist | **Use** |

## 6. What to avoid so it still reads as a house

1. Smooth-scroll inertia and any scroll hijack on the storefront.
2. Custom cursors, magnetic buttons, mouse trails, cursor-following blobs.
3. A preloader or percentage counter (already removed in the December reform).
4. WebGL heroes, liquid or displacement hover effects, image rings in the product grid.
5. Split-text word-by-word headline animations and glowing gradient type.
6. Marquees, tickers and "scroll to explore" copy.
7. More than one pinned/scrubbed section per page, and more than one parallax.
8. Decorative 3D that is not the product or its packaging.

The rule that separates Khaite and The Row from the demos: motion is attached to **photography and the garment**, not to the chrome around it.

## 7. Recommended set for LA EDEL (8 interactions)

1. **Home hero — slow garment video.** 8–10 s muted loop of one gown moving (train, sleeve, light on beading), 9:16 for phones, poster first, image fallback; one line of copy bottom-left; optional 300 ms clip reveal on the wordmark. *`<video>` + CSS; no library.*
2. **Page heroes — still with a clip-path reveal.** 600 ms `clip-path: inset(0 0 100% 0 → 0)` with the house ease; honours reduced motion. *CSS keyframes.*
3. **Header hide-on-scroll** with a 200 ms return; hairline stays. *Small scroll listener.*
4. **Product gallery — stacked desktop photographs, tap/click to a full-screen zoom layer** with pointer-following origin on desktop, pinch on phones; include a 4–6 s turn video as item two. *CSS transform + `<video>`.*
5. **Product card second (and third) view**: cross-fade on hover, swipe with visible dots on phones. *Layered `<img>`, opacity 300 ms.*
6. **Collection section — editorial scroll reveals** using `animation-timeline: view()` for images (opacity + 24 px rise) and one 6–8 % parallax on the lead photograph; JS fallback via `IntersectionObserver`. *CSS scroll-driven animations.*
7. **Packaging section — keep the scroll-driven R3F box** as the single 3D moment: sticky canvas, progress 0–1, procedural materials, `dpr ≤ 1.5` on phones, `frameloop="demand"` outside the section, `PackagingReveal` fallback. If a timeline with pinned captions is wanted, add GSAP ScrollTrigger (`scrub: 0.8`) rather than Lenis. *R3F already in the repo.*
8. **Route transitions**: 300 ms fade through the page background with the View Transitions API, no curtains; the gallery image shared between card and product page may persist via `view-transition-name`. *Native API.*

Total new dependencies: none required; GSAP optional for item 7.

---

## Sources and access notes

**Read directly (HTML inspected in the cloud session):** khaite.com; therow.com; zimmermann.com/us; chanel.com/us/fashion; smashingmagazine.com.

**Fetched and read:** Awwwards — Cartier Watches & Wonders case study (https://www.awwwards.com/watches-wonders-immersive-experience-for-cartier.html); Loro Piana Workshop of Wonders (https://www.awwwards.com/sites/loro-piana-workshop-of-wonders, live at https://festivequest.loropiana.com/teaser); DG Velvet landing element (https://www.awwwards.com/inspiration/landing-dg-velvet-collection-experience, live at https://beautytools.dolcegabbana.com/en-it/velvet); Fabulous World of Dior scroll element (https://www.awwwards.com/inspiration/scroll-the-fabulous-world-of-dior-1, live at https://thefabulousworldofdior.com/); Jacquemus SOTD 2018 (https://www.awwwards.com/sites/jacquemus); Baymard, secondary hover information (https://baymard.com/blog/secondary-hover-information).

**Via search summaries only (not opened):** Codrops — WebGL distortion hover (https://tympanus.net/codrops/2018/04/10/webgl-distortion-hover-effects/), On-Scroll 3D Carousel (https://tympanus.net/codrops/2025/05/07/on-scroll-3d-carousel/), Trionn architecture (https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/); Chrome scroll-driven animations (https://developer.chrome.com/docs/css-ui/scroll-driven-animations); WebKit guide (https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/); caniuse `animation-timeline: scroll()` (https://caniuse.com/mdn-css_properties_animation-timeline_scroll); GSAP ScrollTrigger docs (https://gsap.com/docs/v3/Plugins/ScrollTrigger/); Lenis README (https://unpkg.com/lenis@1.3.8/README.md); R3F scaling performance (https://r3f.docs.pmnd.rs/advanced/scaling-performance); Apple-style canvas sequences (https://css-tricks.com/?p=308477, https://gsap.com/community/forums/topic/25188-airpods-image-sequence-animation-using-scrolltrigger/); Rolex rotating watch thread (https://community.shopify.com/t/how-can-i-add-animation-to-my-website-like-rolexs/214134); 360 viewer frame counts (https://acquireconvert.com/ai-product-photos/360-degree-view); Hermès 2026 illustrated homepage (https://domusweb.it/en/news/2026/01/07/herms-new-website.html, https://fastcompany.com/91471305/hermes-hand-illustrated-website-is-the-u); Zegna Born in Oasi (https://lbbonline.com/news/menswear-brand-zegnas-immersive-web-experience-celebrates-italian-luxury-and-sustainability); Burberry 2023 relaunch (https://www.burberryplc.com/news/brand/2023/burberry-launches-refreshed-website-to-mark-new-creative-era); Moncler City of Genius (https://rga.com/work/moncler); Loewe redesign (https://work.co/news/inside-the-redesigned-loewe-site/); Awwwards look critique (https://hn.svelte.dev/item/44221430); Shopify fast video banners (https://performance.shopify.com/blogs/blog/fast-video-banners); prefers-reduced-motion (https://web.dev/articles/prefers-reduced-motion).

**Could not be loaded from the cloud session** (host not in the environment allowlist or bot-walled): tympanus.net, lbbonline.com, work.co, gsap.com, developer.chrome.com, webkit.org, siteinspire.com, awwwards.com without "www" (the annual-awards page), loewe.com, zegna.com, hermes.com, gucci.com, rolex.com, toteme-studio.com, jacquemus.com (403), bottegaveneta.com (403), baymard's Gucci video/360 example (paywalled). Statements about those sites rest on search summaries and award listings, and durations quoted for Apple and Rolex are inferred from teardowns, not from their code.
