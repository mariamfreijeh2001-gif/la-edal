# Anti-generic design research for LA EDEL

*Evidence-based notes on what makes a site read as "AI-generated" or "template-made", and how real luxury houses and editorial designers do the opposite. Compiled 1 December 2026 to guide the LA EDEL design system (Doha dress house, bilingual EN/AR).*

**How this was researched, honestly.** Web search worked throughout; direct page fetches were limited by the session's network allowlist. Loaded in full: the *Anti-AI-slop ban list* wiki, and the live HTML/CSS of Ounass (EN and AR), Elie Saab, Self-Portrait, Cult Gaia, Valentino and Brunello Cucinelli, from which typefaces and sizes below were read directly. Could **not** be loaded (blocked or bot-walled): typewolf.com, fontsinuse.com, underconsideration.com, itsnicethat.com, monotype.com, blog.29lt.com, design.google, logrocket, grammarly, dior.com, net-a-porter.com, mytheresa.com, loropiana.com, jacquemus.com, maxmara.com, tallermarmo.com, bouguessa.com, ramialali.com, and the Shopify `products.json` endpoints. Where a claim rests only on a search-engine excerpt of those sources, it is marked *(via search)*. Nothing below is invented; gaps are stated.

---

## 1. Catalogue of AI / template tells

Each item: what it is, why it reads as generic, source.

### Visual
| Tell | Why it reads generic | Source |
|---|---|---|
| Purple-to-blue (violet→indigo) gradients on buttons, heroes, text | The single most recognised "AI default"; the statistical centre of training data | ux-skill ban list; superdesign.dev *(via search)* |
| Glow rings, neon glows, glass panels on every card | "Premium" signalled by effect rather than by restraint; ban list says one glass element per page at most | ux-skill ban list |
| Same border radius on everything (the 12px card) | Radius should vary by element role; uniformity reads as a framework default | ux-skill ban list |
| Heavy drop shadows on flat cards, faux-3D depth | Implies elevation that has no meaning in the layout | ux-skill ban list |
| All gradients at 135deg; "rainbow" gradient text or animated gradient borders | Decorative, undifferentiated; the look of the 2023 "Linear" SaaS template | ux-skill ban list; LogRocket *(via search)* |
| Low-contrast pastel accents on white | Fails WCAG AA; looks like an untested mock-up | ux-skill ban list |

### Layout
| Tell | Why | Source |
|---|---|---|
| Centred hero → three equal feature cards → testimonials → CTA → footer | The recognised template sequence; "a few screenshots, a generic headline, a couple of feature cards" | ux-skill ban list; Framer community thread and AdminLTE roundup *(via search)* |
| Everything centred; identical 12-column spans; equal-height cards; 4×4 identical grids | Symmetry and equal weights signal no editorial decision was made; asymmetry signals intent | ux-skill ban list |
| Uniform section padding and identical `<hr>` dividers between every block | Padding and transitions should reflect section weight | ux-skill ban list |
| Full-bleed decorative images with no information; floating abstract blobs | Image carries no meaning; "abstract imagery instead of product-in-context" | ux-skill ban list |
| `h-screen` mobile heroes | Hides the content below the fold on phones | ux-skill ban list |
| Bento grids and dark-mode product screenshots | The "Linear look": dark minimal, glows, product shots; "almost every SaaS website looks the same" | LogRocket, Department of Product *(via search)* |

### Typography
| Tell | Why | Source |
|---|---|---|
| Inter (or any one sans) as both body and display | The default of generated pages; no tonal decision made | ux-skill ban list |
| Title Case On Every Line; all-caps body text; loose tracking on body | Title case in headings is also a named sign in Wikipedia's AI-writing guide | ux-skill ban list; the-decoder summary of Wikipedia guide |
| Display headlines wrapping to 5–6 lines; display faces under 24px | Display type loses character small; long wrapped headlines read as unedited prompt output | ux-skill ban list |
| Heavy serif on every headline as a "luxury" costume | A trend default; serif should serve tone, not category | ux-skill ban list |

### Copy
| Tell | Why | Source |
|---|---|---|
| "Elevate", "Discover the art of…", "Experience…", "Unlock", "Empower", "Leverage", "Transform" | Filler verbs that substitute for a concrete claim | ux-skill ban list |
| "Delve", "tapestry", "realm", "landscape", "vibrant", "embark", "meticulous", "intricate", "testament", "pivotal", "underscore", "foster", "resonate", "nuanced" | Measured spike after ChatGPT: Max-Planck study found "meticulous", "delve", "realm", "adept" up 35–51% in 18 months | Plus AI list; CQU/SBS reporting on the Max-Planck study; Grammarly and QuillBot lists *(via search)* |
| Inflated significance ("stands as a testament", "a pivotal moment", "underscores its importance") | Named in Wikipedia's *Signs of AI writing* | TechCrunch, the-decoder *(via search)* |
| Rule-of-three everywhere ("timeless, elegant, effortless"); "not just X but Y"; false ranges ("from intimate gatherings to global moments") | Named patterns in the Wikipedia guide and its coverage | Fast Company, FlowingData *(via search)* |
| Round-number stats ("10,000+ happy clients"), "John Doe" testimonials, "Acme" brand names, lorem ipsum, throat-clearing welcomes | Signal unreplaced placeholder content | ux-skill ban list |
| Generic mission statements and slogans with no context | "Bland, polite marketing voice; lacks edge and specificity" | ux-skill ban list |

### Motion
| Tell | Why | Source |
|---|---|---|
| Fade-up on every element; parallax on every section; continuously animating things | "Busy motion that communicates nothing" | ux-skill ban list |
| 600ms on routine actions; linear/default `ease` | Routine actions should be 100–150ms; easing should have character | ux-skill ban list |
| Animating width/height (reflow), autoplay video with sound, no skeleton states | Technical sloppiness visible to the user | ux-skill ban list |

### Imagery and iconography
| Tell | Why | Source |
|---|---|---|
| Stock-photo smiles; AI-rendered models with airbrushed skin, unnatural teeth, features that change between shots | Zalando explicitly rejects "airbrushed skin, unnatural teeth, inconsistent facial features" and "unrealistic background and lighting, unnatural reflections, wrong shadow angles" | Zalando image guidelines *(via search)* |
| Emoji as icons; mixed icon styles (line + filled + emoji); sparkle ✨ icons | No single icon system; sparkle = "AI feature" shorthand | ux-skill ban list |
| Mixed illustration systems, default chart/toast/modal styling | No design system present | ux-skill ban list |

**Meta-fingerprints** (the ban list's combinations): purple gradient + Inter + centred + three cards; everything glows; Title Case throughout; "empower/leverage/unlock" copy; stock photo + placeholder testimonials; fade-up + parallax + decorative motion together.

---

## 2. Counter-principles from real luxury and editorial design

### 2.1 Type-led identity, not effect-led
- **Brunello Cucinelli** (brunellocucinelli.com, read from live CSS): a three-font system of **GT Eesti** (sans, UI and labels), **IvyPresto Display Light / Light Italic** (high-contrast serif, headlines) and **TT Livret Text** (text serif, long copy). Light weights only for the serif; no bold display.
- **Ounass** (ounass.qa, live CSS): **Portrait** (Commercial Type, Berton Hasebe, a Renaissance-derived serif) at 24–30px, weight 400, for titles; **Nunito Sans** at 11–14px for everything else; tracking is tokenised (`--tracking-default`, `--tracking-outward`, `--tracking-outward-xl`), i.e. letter-spacing is opened only on small caps labels, never on body.
- **Valentino** (valentino.com, live CSS): **DIN Pro / PF DIN Text Pro** as the workhorse, with **Libre Baskerville** and **EB Garamond** reserved for editorial moments. Product names are built from fabric + line + length: "Cady Couture Embroidered Short Dress", "Crepe Satin Midi Dress"; colourways are named ("Paris", "Vanilla", "Celadon/silver").
- **Elie Saab** (eliesaab.com, live CSS): **Jost** (300–600) with **Futura** Light/Medium; a single geometric voice, caps for labels.
- **Self-Portrait** (self-portrait.com, live CSS): **ABC Diatype** (Dinamo) body plus a variable display face, **Amazonia**; headline tracking −0.04em. Homepage headline: *"Portraits of a Woman in Motion"*, one link: *DISCOVER MORE*. Navigation is three words: Shop / Edits / Sale. Edits are named plainly: "Modest Edit", "Hero Dresses", "Party Mode".
- **Cult Gaia**: **SURT** (sans) + **LOVE** (display) — two fonts, both proprietary-feeling, no Inter.
- **Dior**: AKQA's redesign included "a bespoke serif typeface to pay homage to the editorial roots of the brand"; in 2025 Jonathan Anderson returned the house to **Cochin** (FashionUnited). Monotype's earlier analysis had the site using **Century Gothic** with captions in all caps *(via search)*.
- **Céline**: custom face commissioned from Studio Peter Miles, based on Nebiolo's 1930 **Semplicità**, never licensed for sale (Fonts in Use *via search*). **Jacquemus**: custom **Jacquemus Condensed** headline face by Guillaume Sbalchiero, "like wooden shop-sign letters" (It's Nice That *via search*).
- Lesson: every house above owns at most **two or three faces**, at least one of which is not a Google default, and uses the serif in **light weights at large sizes only**.

### 2.2 The sans-serif "blanding" cautionary tale
Burberry's 2018 Peter Saville sans wordmark was called "predictable, generic and a bit… blah" (Transform), "a very ordinary logo for such an iconic British brand" (Design Week), and on Twitter "just Peter Saville picking a font"; Burberry reverted to a serif in 2023, as did Saint Laurent and Dior (Dezeen, FashionUnited, nss *via search*). The Drum's "Fashion shot the serif" and Hypebeast's "Why do all new fashion logos look the same?" document the homogenisation. **For LA EDEL this is the strongest argument to keep Castoro Titling as the identity face and resist a generic grotesque.**

### 2.3 Editorial grid, asymmetry, white space
- Agency and practitioner sources (KIJO, Wix Studio, Nucleus "Architecture of Digital Luxury", IIAD "Why some websites feel expensive" *via search*) converge on: generous white space, "editorial layouts that feel like digital magazines", a refined serif paired with a clean sans, copy that "reads like a high-end print publication rather than punchy advertising". None of the mainstream guides addresses asymmetry directly; the ban list does ("asymmetry signals intent", "vary column spans to fit content", "asymmetric footers").
- Observed: Self-Portrait's homepage is a full-bleed silent video followed by landscape "edit" tiles with a short label beneath each — no card chrome, no shadows, no icons. Valentino's listing is an image wall with the product name and colour as plain text.
- Rule for LA EDEL: a 12-column grid used at 5/7 or 4/8 splits; image columns and text columns of unequal width; one hairline rule (`1px`, 10–15% black) rather than boxed cards; section spacing that scales with importance (e.g. 160px before a campaign story, 64px between product rows).

### 2.4 Hairlines, numerals, small caps, one accent
- Ounass separates its mini-cart title with a `1px solid #e4e4e4` hairline and almost no shadow (`0 2px 4px #0000000a`) — the shadow is 4% opacity, effectively invisible. That is the right ceiling for elevation on a luxury site.
- Labels (category, size, "New", "Made in Doha") in **spaced caps at 11–12px** are the only place tracking is opened (Ounass tokenises this). Body is never tracked.
- Prices and sizes in **tabular lining numerals** (`font-variant-numeric: tabular-nums`) so columns align; this is standard retail typography and visibly separates a shop from a template.
- A single accent colour is used for **state** (link hover, sale, error), never for decoration. Cucinelli, Ounass and Valentino are black/near-black on white or warm off-white; colour comes from the photography.

### 2.5 Motion
- Luxury sources describe motion as "choreography rather than a dance party"; a practitioner heuristic gives 300–500ms for micro-interactions and 500–700ms for reveals, ease-out curves, long slow fades on hover (IIAD, Kolenda *via search*). The ban list caps routine actions at 100–150ms and allows one parallax per page. Reconcile as: **UI feedback 120–200ms; image reveals 500–700ms `cubic-bezier(0.2, 0.6, 0.2, 1)`; nothing loops; honour `prefers-reduced-motion` by removing, not slowing, movement.**
- Self-Portrait's only motion is one muted, loopable hero video with pause control. Valentino uses still image walls.

### 2.6 How houses write
Short, concrete, no superlatives, fabric first. Examples (quoted from retailer/brand copy via search):
- The Row at Net-a-Porter: *"This 'Johanne' maxi dress has been made in Italy from fluid silk-crepe in a figure-skimming fit with an elevated racerback neckline."* One sentence: origin, fabric, fit, neckline.
- The Row at Mytheresa: *"Made in Italy from wrinkle-resistant crêpe, it's cut to a simple straight-fit silhouette that drops from the shoulders."*
- Mytheresa fit note: *"Fits large to size – we recommend trying one size smaller."*
- Net-a-Porter model line: *"Model is 180cm/ 5'11" and is wearing an IT 40."* Details: *"Concealed zip fastening along back"*, then fibre, care, product code.
- Elie Saab (own site): a strapless bodice with sequin and floral embroidery, a flared floor-length silk skirt — then product code and bullets. Selfridges on Saab: *"doesn't need pomp and circumstance… puts all the focus on fabric."*
- Chloé: a two-line blurb, then "Product Details" with fibre content (*"outer shell 100% silk"*), fit, model height and sample size, and sometimes *where* it was made ("a long-standing partner based in Morlaàs, France").

---

## 3. Typography intelligence

### 3.1 What fashion actually uses (2018–2026)
- Serifs seen on fashion and luxury sites: **Canela** ("wildly popular with fashion brands", Typewolf 2018), **Portrait** (Ounass), **IvyPresto** (Cucinelli), **GT Super** (Irene Neuwirth jewellery, Typewolf), **Signifier** (Typewolf 2025), **Libre Baskerville / EB Garamond** (Valentino editorial), **Cochin** (Dior), **Lyon**, **Caslon**.
- Sans partners: **Nunito Sans** (Ounass), **GT Eesti** (Cucinelli), **DIN** (Valentino), **Jost/Futura** (Elie Saab, and Jacquemus's site reportedly Futura PTT at 18px *via search*), **ABC Diatype** (Self-Portrait), **Switzer**, **Apercu**, **Maison Neue**. Awwwards' own fashion filter lists Futura, Druk and Canela as the most-tagged faces.
- Pattern: **one serif for display (light weight, 24–64px), one humanist or geometric sans for everything functional (11–16px)**, caps labels tracked, body untracked.

### 3.2 Pairing with Castoro Titling (LA EDEL's current display face)
Castoro Titling is John Hudson's (Tiro Typeworks, 2020) all-capitals companion to Castoro, its capitals "re-hung on the proportions of Roman inscriptional letters"; one weight, OFL, on Google Fonts since 2023 (Tiro, Fontsource). Implications:
1. It is **capitals only** — use it for wordmark, section titles and product names at ≥24px; never for sentences or anything under 20px (ban-list threshold).
2. The natural text partner is **Castoro** roman/italic (same designer, same proportions) for editorial paragraphs and italics in product stories.
3. For the functional sans choose something quiet with real small sizes: Nunito Sans (Ounass precedent), Jost (Saab precedent), or a humanist such as Source Sans / Figtree. Avoid Inter.
4. Tracking: Castoro Titling caps at display size need **+0.02 to +0.06em**; a small-caps label style (12px, +0.12em) can reuse it for "New", "Sold out", category names.
5. Numerals: Castoro's are lining; set `tabular-nums` for prices.

### 3.3 Arabic on bilingual luxury sites (what could be verified)
- **Ounass (ar.ounass.qa)**: live CSS sets `--font-arabic: NotoKufiArabic`, served as Regular and Bold woff2, replacing *both* Portrait and Nunito Sans in RTL; the Latin faces remain for prices and brand names (`--primary-en-font`). Same pixel sizes (11/12/13/14/16/24/30px) in both languages.
- **Qatar Airways**: the 2016 visual style guide names **Jotia** (Light, Medium) for English; the Arabic section (1.9.2) exists but its face could not be read *(via search)*.
- **Qatar National Day 2025** brand book: **Bahij TheSans Arabic** for all text. **National Museum of Qatar** (Pentagram): **Chevin Light** + custom **Corniche Arabic Light**. **Mathaf** (Wolff Olins + Pascal Zoghbi/29LT): hybrid Kufi–Naskh Arabic drawn to pair with lowercase Latin. **Museum of Islamic Art** (Landor Dubai + 29LT): Eastern-Kufic bilingual family, "Arabic and Latin glyphs drawn simultaneously". **Design Doha Biennial** (Pentagram, 2026): "a bilingual structure that gives equal presence to Arabic and English".
- **Luxury houses in Arabic**: Lanvin's Arabic logotype (29LT, 2024) explored Thuluth and Eastern Kufi to "harmonise with the new Latin serif" by M/M Paris; Balmain's (29LT, 2023) matched a caps block layout; Chaumet's Arabic logo (2024) was commissioned through **M7 in Doha** from local designer Zainab AlShibani and now sits on all Gulf flagships (Qatar Museums press release). Dior Arabia's web face could not be verified (403).
- **Msheireb** master-brand typeface: not documented in any reachable source; only Pentagram's sub-brands (Sada/Mada) were found. Stated as a gap.

### 3.4 Rules for matching Latin and Arabic
- Arabic "doesn't really have an x-height; it has a range of vertical heights" (TypeTogether, *Architecting Bree Arabic*); the readable core sits at the Arabic **loop-height** (Smitshuijzen). So match **optical size, not point size**: Arabic usually needs to be set **larger** than the Latin at the same nominal size, and line-height **taller** (ascender/descender range is bigger). Treat the exact factor as a per-typeface test, not a constant; no reachable source confirmed a fixed "10–15%" rule.
- Match **contrast and colour** (stroke modulation and page greyness), not letter shapes. "A high-contrast serif Latin with a traditional Naskh" is the documented editorial pairing; **Lyon Arabic** was drawn to accompany Lyon Text; **Greta Arabic** to Greta Text (Typotheque, Eye on Design). Fontsource describes **Noto Naskh Arabic** as "serif-style, meant for use alongside serif fonts" and **Noto Kufi Arabic** as "mainly for larger font sizes" — i.e. Kufi for titles, Naskh for paragraphs, which is exactly how Ounass does *not* do it (Kufi for all) and how LA EDEL's current stack (Castoro Titling + Amiri + Noto Naskh Arabic, per `src`) already leans.
- Practical rules: (1) Arabic body 1.06–1.12× the Latin body size, line-height 1.7–1.8 vs 1.5; test. (2) Never fake-bold Arabic; use a real weight. (3) Never letter-space Arabic (it breaks connections) — caps-tracked Latin labels get an Arabic equivalent with **no** tracking and a slightly heavier weight. (4) Mirror the grid (`dir="rtl"`), keep imagery un-mirrored. (5) Keep Latin numerals or Eastern Arabic numerals consistently per market (Qatar retail uses Western digits, as Ounass does). (6) Logo stays Latin; if an Arabic logotype is needed, commission it (Lanvin/Chaumet precedent) rather than typing the name in a Kufi font.

---

## 4. Copy style guide (so it does not read as AI)

**Voice.** A house, not a platform. First person plural sparingly ("we cut", "we fit"); mostly the garment is the subject.

**Sentence length.** Product description: 1–3 sentences, 12–25 words each. Campaign headline: ≤6 words. Never a paragraph on a listing card.

**Order of a dress description** (The Row / Chloé / Net-a-Porter pattern): origin and fabric → silhouette and length → one construction detail (neckline, sleeve, closure) → fit note → model line. Then bullets: fibre, lining, closure, care, product code, made in.

**Banned words and patterns.** elevate, elevated, discover the art of, experience (as a noun for shopping), unlock, empower, leverage, transform, timeless (unless a specific claim follows), effortless, exquisite, luxurious, stunning, breathtaking, curated, bespoke (unless it is actually made to measure), crafted with passion, meticulously, intricate, delve, tapestry, realm, journey, embark, testament, pivotal, underscore, resonate, seamless, iconic, ultimate. Patterns: lists of three adjectives; "not just a dress, but…"; "from X to Y" false ranges; Title Case Headings; exclamation marks; emoji; em-dash chains; rhetorical questions ("Looking for the perfect gown?"); round-number proof ("1,000+ brides").

**Say instead.** The fabric by name (silk crepe, duchesse satin, cady, tulle, organza, mikado), the weight ("mid-weight, no stretch"), the construction ("boned bodice", "concealed zip at back", "hand-finished hem"), the length in centimetres, the colour by a specific name ("absinthe", "orient blue", "vanilla" — Elie Saab and Valentino name colours this way), the place ("cut and finished in our Doha atelier"), the lead time in days, the model's height and the size she wears.

**Examples rewritten.**
- Generic: *"Elevate your evening with this stunning, timeless gown crafted with meticulous attention to detail."*
- House: *"Floor-length gown in ivory silk crepe with a boned strapless bodice and a concealed zip at the back. Fully lined. Fits true to size; model is 176cm and wears an S."*
- Generic hero: *"Discover the Art of Elegance."* House hero: *"Evening, cut in Doha."* or *"Spring collection. Twelve dresses."*
- Arabic copy: write it, do not machine-translate the English; keep the same order (fabric → cut → detail → fit) and the same measurements; avoid Classical rhetorical flourishes that mirror the English superlatives.

**Microcopy.** Buttons are verbs: "Add to bag", "Book a fitting", "Request fabric swatch". Not "Explore", "Learn more", "Get started". Empty states and errors in plain language ("Nothing in your bag yet.").

---

## 5. Imagery guidance

- **Ratio.** Portrait, one ratio everywhere. Industry references: Zalando 1:1.44 (premium minimum 1800×2600px); ABOUT YOU 3:4 (minimum 1125×1500px). LA EDEL's existing product renders are 960×1280 = **3:4**; keep 3:4 for grids and product pages, 2:3 only for campaign full-bleeds, and never mix within one grid.
- **Background.** One studio tone across the whole catalogue: Zalando's premium best practice is light grey **#F1F1F1** for model views (pure white is reserved for packshots and is classed non-compliant as a premium front crop); ABOUT YOU uses **#F4F4F5**. Pick one warm off-white/grey and lock it; this single decision does more for "house" consistency than any UI choice.
- **On-model vs ghost mannequin vs flat lay.** Baymard: 42% of users try to judge scale from images, 28% of sites give no in-scale image, and "cut-out images on white are simply not enough for apparel"; wearables should be shown on a person. Vendor guidance: ghost mannequin leads for structured pieces and gives uniform pose across a range; on-model leads for fashion, with ghost as the secondary view. Recommendation: **lead with on-model front (3/4 length or full), then back, then a ghost or hanging full-length, then two details (embroidery, closure, hem); 5–7 images per dress.** Flat lay only for accessories.
- **Consistency rules.** Same lens height and distance for all front views; same crop line (feet in frame for gowns); same model or a stated model line per product; group identical view types in the same order on every page (Zalando); record model height and size worn as metadata (Chloé, Net-a-Porter practice).
- **What disqualifies an image.** Airbrushed skin, inconsistent facial features between shots, impossible reflections or shadow angles, AI-looking hands and jewellery (all in Zalando's reject list). If renders are used (the sample catalogue was generated), they must pass that list and be replaced with photography before launch.
- **Campaign imagery.** Keep the two existing campaign renders on green as the only colour-field images; everything else is studio. One campaign colour per season.

---

## 6. Reviewer checklist for LA EDEL

Run on every page; any "yes" in A is a blocker.

**A. Hard tells**
- [ ] Purple/blue or any decorative gradient; glow; glassmorphism
- [ ] Three equal cards with icons; centred hero stack; identical radius on everything
- [ ] Inter or a system sans as display; Castoro Titling below 20px or used for sentences
- [ ] Title Case Headings; tracked body text; all-caps paragraphs
- [ ] Any banned word from §4; three-adjective lists; "not just… but"; exclamation marks; emoji; sparkle icons
- [ ] Placeholder names, round-number stats, lorem, fake testimonials
- [ ] Fade-up on every section; looping animation; >200ms UI feedback; parallax >1
- [ ] Mixed image ratios in one grid; mixed backgrounds; AI artefacts (skin, hands, shadows)

**B. House standards**
- [ ] Two or three typefaces total; serif light at display sizes; one sans for UI
- [ ] Labels in spaced caps 11–12px only; prices tabular numerals; hairlines ≤15% black; shadows ≤4% opacity
- [ ] Asymmetric column splits; spacing scaled by section weight; no card chrome around products
- [ ] One accent colour, used only for state
- [ ] Product copy follows fabric → cut → detail → fit → model line; bullets for fibre/lining/closure/care/code/made in
- [ ] Arabic: Naskh text face for paragraphs, Kufi or titling only for headings; Arabic body ~1.06–1.12× Latin, line-height ≥1.7; no letter-spacing; real bold weights; RTL grid mirrored, imagery not; Arabic written, not translated
- [ ] 3:4 images, one background tone, 5–7 views in the same order, model height and size stated
- [ ] `prefers-reduced-motion` removes motion; video muted with pause control
- [ ] Buttons are verbs; no "Explore"/"Learn more"/"Discover"

---

## Sources

Loaded directly (full page or live CSS):
- https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list
- https://www.ounass.qa/ and https://ar.ounass.qa/ (HomeDesktop.css / HomeDesktop.rtl.css — Portrait, Nunito Sans, Noto Kufi Arabic, size and tracking tokens)
- https://www.ounass.com/ (atg.css)
- https://www.eliesaab.com/ (Jost, Futura)
- https://www.self-portrait.com/ (define.css — ABC Diatype, Amazonia; homepage copy)
- https://cultgaia.com/ (SURT, LOVE)
- https://www.valentino.com/en-gb/ and https://www.valentino.com/en-gb/women/ready-to-wear/dresses (clientlib CSS — DIN Pro, PF DIN Text Pro, Libre Baskerville, EB Garamond; product naming)
- https://www.brunellocucinelli.com/en/ (global.css — GT Eesti, IvyPresto, TT Livret Text)
- https://www.awwwards.com/websites/fashion/
- Local repo `src/` (Castoro Titling, Amiri, Noto Naskh Arabic currently configured)

Via search excerpts (page itself not loadable from this session):
- https://blog.logrocket.com/ux-design/linear-design
- https://www.framer.com/community/posts/YPtWWo3HypoTHNUqGJPYTv/
- https://adminlte.io/blog/saas-landing-page-design-examples/
- https://superdesign.dev/blog/why-ai-design-looks-generic
- https://www.utsubo.com/blog/built-with-ai-trust-signals-2026
- https://kijo.london/blog/luxury-website-design
- https://www.wix.com/studio/blog/luxury-website-design
- https://www.nucleus.co.uk/opinion/The-Architecture-Of-Digital-Luxury
- https://www.iiad.edu.in/the-circle/why-some-websites-just-feel-expensive/
- https://nickkolenda.com/tactics/luxury-slow-motion
- https://www.typewolf.com/blog/favorite-sites-of-march-2018
- https://www.typewolf.com/blog/favorite-sites-of-august-2018
- https://www.typewolf.com/site-of-the-day
- https://www.typewolf.com/portrait
- https://fontsinuse.com/typefaces/127741/celine.rss
- https://www.itsnicethat.com/articles/guillaume-sbalchiero-graphic-design-290321
- https://www.monotype.com/resources/expertise/fonts-and-luxury-brands-fashion
- https://akqa.com/work/dior/the-maison-dior
- https://fashionunited.com/news/business/diors-artistic-director-jonathan-anderson-changes-the-brands-font/2025092968453
- https://www.dezeen.com/2025/06/13/burberry-logo-redesign-irresponsible-peter-saville/
- https://transformmagazine.net/articles/2018/burberry-launches-polarising-new-logo-and-monogram
- https://www.designweek.co.uk/issues/30-july-5-august-2018/burberry-reveals-new-logo-and-monogram-designed-by-peter-saville
- https://www.thedrum.com/opinion/2020/11/20/fashion-shot-the-serif-homogeneous-logos-and-luxury-branding-intertwine
- https://hypebeast.com/2018/9/fashion-logo-balenciaga-celine-calvin-klein-burberry
- https://qz.com/1475323/how-your-phone-changed-fashions-logos
- https://www.nssmag.com/en/fashion/41960/are-fashion-logos-changing-again
- https://www.tiro.com/fonts/castoro-titling and https://fontsource.org/fonts/castoro-titling/about
- https://www.qatarairways.com/content/dam/tradepartners/pdf-files/Brand-Elements_Section-1.pdf
- https://www.qatar.qa/media/2025/11/QND2025_Brand_Guidebook_EN.pdf
- https://www.pentagram.com/work/national-museum-of-qatar
- https://www.pentagram.com/work/design-doha-biennial
- https://www.pentagram.com/work/sada-mada
- https://blog.29lt.com/2011/01/07/mathaf-corporate-font/
- https://blog.29lt.com/2014/01/13/mia-corporate-type-for-the-museum-of-islamic-art/
- https://blog.29lt.com/2024/02/14/lanvin-arabic-logo
- https://blog.29lt.com/2023/03/22/balmain-arabic-logo/
- https://underconsideration.com/brandnewawards/online/2010/mathaf-by-wolff-olins
- https://qm.org.qa/en/press/press-releases/maison-chaumet-collaborates-with-m7-on-the-design-of-new-arabic-logo/
- https://www.type-together.com/bree-arabic-process
- https://www.khtt.net/en/page/1562/letter-proportions-in-dual-script-fonts.
- https://typotheque.com/articles/the_influences_of_greta_arabic
- https://eyeondesign.aiga.org/one-design-two-flavors-lyon-arabic-brings-a-new-slant-to-traditional-characters/
- https://fontsource.org/fonts/noto-naskh-arabic/about and https://fontsource.org/fonts/noto-kufi-arabic/about
- https://uhra.herts.ac.uk/id/eprint/25991/ (Khajeh, bi-scriptual Arabic–Latin typography thesis; findings not readable)
- https://www.net-a-porter.com/en-ae/shop/product/the-row/clothing/maxi-dresses/johanne-silk-crepe-maxi-dress/46376663162871911
- https://www.mytheresa.com/gb/en/women/the-row-mirna-crepe-midi-dress-black-p00519319
- https://www.mytheresa.com/it/en/women/elie-saab-belted-velvet-gown-black-p01103882
- https://www.net-a-porter.com/en-gb/shop/product/stella-mccartney/clothing/tanks-and-camis/satin-top/46376663162848889
- https://www.selfridges.com/US/en/product/elie-saab-puff-sleeve-open-back-woven-gown_238-3004827-10625/
- https://eliesaab.com/products/silk-long-dress_absinthe-green_d0843np25si001
- https://www.chloe.com/en-us/p/ready-to-wear/dress/CH26SRO06008527.html
- https://www.modaoperandi.com/women/p/zuhair-murad/icy-lake-embroidered-l-drs/694222
- https://partner.zalando.com/university/article/zalando-image-guidelines
- https://partner.zalando.com/university/article/premium-designer-image-guide
- https://partner.zalando.com/university/article/apparel-image-guide
- https://docs.partner.aboutyou.com/user-guide/product-image-requirements
- https://baymard.com/research-articles/in-scale-product-images
- https://baymard.com/research-articles/human-model
- https://racklify.com/encyclopedia/on-model-photography-vs-flat-lay-and-ghost-mannequin-how-to-choose-for-e-commerce/
- https://clippingexpertasia.com/blog/ghost-mannequin-vs-flat-lay-vs-on-model-photography/
- https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/
- https://the-decoder.com/heres-how-to-spot-ai-writing-according-to-wikipedia-editors/
- https://flowingdata.com/2025/10/20/signs-of-ai-writing-on-wikipedia/
- https://fastcompany.co.za/tech/2025-08-29-how-to-disguise-your-ai-writing-here-are-a-few-tips
- https://lithub.com/heres-a-handy-guide-to-help-you-spot-ai-writing/
- https://plusai.com/blog/the-most-overused-chatgpt-words
- https://www.cqu.edu.au/news/1176759/chatgpt-is-changing-the-way-we-write-heres-how--and-why-its-a-problem
- https://www.grammarly.com/blog/ai-writing/common-ai-words/
- https://quillbot.com/blog/frequently-asked-questions/what-are-some-common-ai-words/
