# LA EDEL — Asset Register

Every image and vector shipped under `public/assets/` with its origin, usage rights status and where it is used. **Nothing in this register is a photograph of a real LA EDEL product.** Garment imagery is AI-generated sample photography created for layout and demonstration; it must be replaced by the brand's own campaign and product photography before launch, and the `sampleBadge` / `sampleNote` labels in the dictionaries stay on until that happens.

| Legend | |
|---|---|
| **PDF** | Extracted from the client's *LA EDEL Packaging System* PDF (brand-owned artwork). |
| **GEN** | Generated with Figma's image-generation tools during this project, from text prompts referencing the brand palette. Sample use only; not presented as product photography. |
| **DERIVED** | Produced in this repository from a listed asset (recolour, crop, composition). |

## Brand vectors — `public/assets/brand/`

| File | Origin | Notes | Used by |
|---|---|---|---|
| `wordmark.svg`, `wordmark-gold.svg`, `wordmark-green.svg` | PDF, page 19 (vector) | Original letterforms, never retyped. The plain file is a mask (`.wordmark` takes `currentColor`); the coloured copies exist for email/OG use. | Header, footer, loader, packaging scene texture, OG image |
| `monogram.svg`, `monogram-gold.svg`, `monogram-green.svg` | PDF, pages 9 and 19 (vector) | LE double-ring monogram. Mask-rendered via `.monogram`. | Loader, entrance, section ornaments, wax seal, tissue tile |
| `lockup.svg` | DERIVED (wordmark + monogram) | Organisation logo for JSON-LD. | `lib/seo/jsonld.ts` |
| `tissue-tile.svg`, `tissue-texture.svg` | DERIVED (monogram repeat on Bordeaux, to the PDF tissue layout) | 96 px repeating tile; texture variant for the 3D tissue material. | `.tissue-pattern`, `PackagingScene` |
| `og-default.jpg` | DERIVED (brand palette + wordmark composition, 1200×630) | Default social image. | `pageMetadata` fallback |
| `../icons/icon.svg` | DERIVED (monogram on Edel Green) | Favicon / app icon. | `app/[locale]/layout.tsx` |

## Packaging — `public/assets/packaging/`

| File | Size | Origin | Used by |
|---|---|---|---|
| `collection.webp` | 1500×1000 | PDF (packaging family visual, cropped and converted) | the story page's box chapter (the packaging page was folded into it on 2 December 2026) image for `/experience` |
| `reveal.webp` | 1500×1000 | PDF (open box with tissue and card) | Experience "pieces" grid, PDP "What arrives" module |
| `bags.webp` | 1500×1000 | PDF (carrier bags) | Experience pieces |
| `paper-details.webp` | 1500×1000 | PDF (tissue and card details) | Experience pieces |
| `wax-seals.webp` | 750×540 | PDF (wax seal detail) | Experience pieces |
| `garment-bag.webp` | 1000×1500 | PDF (garment bag) | Experience pieces |

The 3D box in `components/three/PackagingScene.tsx` is procedural: geometry follows the PDF's dimensions (450 × 350 × 100 mm box, 40 mm lid, 32 mm velvet band, Ø 46 mm seal, A6 card) and its only textures are the brand SVGs above.

## Campaign imagery — `public/assets/campaigns/` (all GEN, sample only)

| File | Size | Prompt intent | Used by |
|---|---|---|---|
| `dress-front.webp`, `dress-profile.webp`, `dress-back.webp` | 1536×864 | Emerald silk-satin gown on a linen dress-form mannequin (brass stand) in a grand Italian atelier-boutique: stone arches, marble floor, late-afternoon light; front, three-quarter profile and back views | Homepage hero (views I/II/III cross-fade). Regenerated 1 Dec 2026 at higher quality; text sits in the empty left third |
| `hero-wide.webp` | 1792×768 | The hero photograph: the gown in the right third of a 21:9 frame with calm wall and floor on the left for the headline | Homepage hero from 768 px |
| `hero-tall.webp` | 1024×1280 | The same scene composed tall, the gown in the upper two thirds | Homepage hero below 768 px |
| `dress-portrait.webp`, `dress-portrait-front/profile/back.webp` | 900×1350, 900×1200 | Portrait crops of the three views | Kept for the product and about pages; no longer in the hero |
| `hero.webp`, `hero-portrait.webp` | 1536×864, 900×1350 | Earlier hero variant (model in Edel Green) | Kept for the admin banner picker; not on the homepage |
| `campaign-gold.webp` | 1024×1536 | Gold evening gown, editorial | Evening category hero, Shop by collection card I |
| `campaign-rose.webp` | 1024×1536 | Rose occasion dress | Occasion category hero, Shop by collection card II |
| `detail-bordeaux.webp` | 1024×1280 | Bordeaux fabric close-up | Homepage chapter 05 campaign split |

## Product imagery — `public/assets/products/<code>/`

**Real photography (OWNER, 2 December 2026).** The eighteen evening gowns under `ss082` … `ss654` and the four white dresses under `wd01` … `wd04` are the owner's photographs from `laedel-media/` (the master copies, untouched), placed whole on a 3:4 canvas of 1200 × 1600 filled with each photograph's own border colour, or fitted when already 3:4; nothing in any picture was altered (method and groupings in `docs/PHOTOGRAPHY_AUDIT.md`). Gowns with several colourways keep each colourway in its own folder (`ss236/cream`, `ss236/pink`, `ss239/blue`, `ss239/pink`, `ss480/green`, `ss480/pink`). The white-dress codes WD01 to WD04 are provisional, assigned in the audit, not by the house. Alt text per frame lives on the product record.

**Generated samples (GEN), retired.** `isabelle`, `sofia` and `camille`, the three day-dress demonstration products, were deleted on 8 December 2026 with the day-dress category: there are no day dresses, so the catalogue is grouped by coverage instead (capes and sleeves, strapless gowns, white dresses). The other nine sample dresses and their recolours were deleted on 2 December 2026.

**Owner-made hero pictures (9 December 2026).** `public/assets/campaigns/owner/hero-{home,evening,capes,strapless,all,new}.webp` (1792 × 1008, upscaled from the owner's 1344 × 756 Gemini renders of the gowns on models in a marble hall) are the heroes of the home page, Evening dresses, Capes and sleeves, Strapless gowns, All dresses and New arrivals; the phones see the owner's nine portrait renders of the same day instead: `hero-{home,evening,capes,strapless,all,new,white,collections}-phone.webp` (SS082, SS558, SS643, SS534, SS239 blue, SS557, SS236 cream and SS654 on a model; 756 × 1344 as sent, or 780 × 1006 where the hall shot was cut in around the figure so her head sits above the copy). The White dresses and Collections pages keep their wide heroes on desktop and take the owner's portrait on phones; the owner's second SS534 picture is unused. They replace the generated location heroes on those pages; `hero-wide`, `hero-tall`, `hero-all`, `hero-new`, `hero-evening` and `hero-white-phone` (now deleted) are no longer referenced.

Related assets: the owner's two campaign photographs `campaign-gold.webp` and `campaign-rose.webp` (1024 × 1536) are used at native size only (`brand/og-default.jpg`, the collections-page card); the heroes `hero-wide`, `hero-tall`, `hero-all`, `hero-evening`, `hero-new`, `hero-collections`, the band `collection-evening`, the story hero `dress-portrait-bordeaux` and the campaign detail `detail-beading` (GEN, 2 December 2026) are generated. The story swatches `story/{beading,organza,chiffon,lace,feathers}.webp` are GEN macro photographs (2 December 2026). `public/assets/campaigns/hero-white.webp` (a diptych of two white-dress photographs, 1920 × 1080), `collection-white.webp` (1600 × 900) and the five fabric swatches `public/assets/story/{beading,organza,chiffon,lace,feathers}.webp` (700 × 700 crops of the originals) are OWNER photography.

On-body visualisations (8 December 2026): `products/ss082/worn-back.webp`, `products/ss236/cream/worn-back.webp` and `products/ss557/worn-back.webp` (1600 × 2143) are GEN images of a model wearing the photographed gown, made from the owner's product photograph with Nano Banana 2.1 via Figma Weave. They carry the image kind `worn`, an alt text that calls them AI visualisations and a "Visualised on the body" caption; see `docs/PHOTOGRAPHY_AUDIT.md` §8 for the order of the gallery and what is still to be generated.

## Usage-rights summary

| Class | Status | Action before launch |
|---|---|---|
| PDF-derived vectors and packaging crops | Client-owned artwork supplied for this project | None, keep as is |
| Generated imagery (campaigns, day-dress samples, heroes) | Created for layout demonstration; no model releases, not real products | Replace with brand photography; delete generated files; remove `sample` labels |
| Owner photography (evening gowns, white dresses, swatches, white hero) | Supplied by the owner 29 November and 2 December 2026 | Owner to confirm the white-dress photographs are the house's own before launch |
| Fonts (Castoro Titling, Jost, Amiri, Cormorant) | SIL Open Font License, self-hosted in `src/styles/fonts/`; Cormorant subset to Latin, Amiri to Arabic + basic Latin with `pyftsubset` (OFL permits subsetting) | None |

## Adding an asset

1. Put it under `public/assets/<brand|campaigns|packaging|products>/`, WebP for photographs (quality 80–85, longest side ≤ 1536 px for campaigns, 1280 px for products, 3:4 for product frames).
2. Add a row above with origin and rights.
3. Reference it with a root path (`/assets/...`); remote hosts must be listed in `NEXT_PUBLIC_IMAGE_HOSTS`.

## Story page imagery (2 December 2026)

Made for the "Our story" page, generated sample imagery (gpt-image-2.5 via Figma), stored under `public/assets/story/` and served through the WebP pipeline:

| File | Shows | Used by |
| --- | --- | --- |
| `silk-satin.webp` | Macro of emerald silk-satin folds | The fabrics |
| `pleated-chiffon.webp` | Macro of soft gold knife pleats | The fabrics |
| `structured-crepe.webp` | Macro of black crepe, two folds | The fabrics |
| `linen-look.webp` | Macro of sand linen-look weave | The fabrics |
| `fine-knit.webp` | Macro of olive fine rib knit | The fabrics |
| `colour-green.webp` | Green linen-embossed box with gold frame line, olive sprig | The colours |
| `colour-bordeaux.webp` | Bordeaux velvet band over bordeaux tissue | The colours |
| `colour-gold.webp` | Gold wax seal (plain double ring, no letters) on a bordeaux band | The colours |

None carries lettering; the wordmark is never retyped.

## Listing banners (2 December 2026)

Wide photographs (1792 × 768) made for the listing headers, generated sample imagery, under `public/assets/campaigns/`:

| File | Shows | Used by |
| --- | --- | --- |
| `hero-all.webp` | A woman walking away in a long-sleeved, closed-back Bordeaux gown down a limestone street of Msheireb, olive trees, late sun | Shop (all dresses) |
| `hero-new.webp` | A woman in profile in the arcade of the Museum of Islamic Art in a long-sleeved, high-necked midnight gown, the bay beyond | New arrivals |
| `hero-collections.webp` | Three women in three arches of the Katara arcade above the Gulf: black column, rose chiffon, sand linen | Collections page |
| `hero-evening.webp` | A woman from behind at the Corniche railing in a long-sleeved, closed-back emerald column, West Bay at blue hour | Evening dresses |
| `hero-occasion.webp` | A woman walking a lantern-hung alley of Souq Waqif in rose chiffon | Occasion dresses |

Sample campaign photographs (generated, 2 December 2026) written as location editorials on film: natural light, real places in and around Doha, imperfections kept, no face shown, every gown covered (sleeves, closed back) for the Doha market, settings cared-for, each figure whole and standing in the right third so the words have the calm left. A film finish is applied in the pipeline (a faint grain, lifted blacks, a touch less saturation) so they read as prints rather than renders. The earlier `banner-*.webp` files were removed; the `collection-*.webp` bands stay for the home page and the story page.

`campaigns/dress-portrait-bordeaux.webp` (1024 × 1280, 2 December 2026): the Bordeaux silk-satin gown in profile with its train, generated sample imagery, the hero of the story page at the owner's ask.
