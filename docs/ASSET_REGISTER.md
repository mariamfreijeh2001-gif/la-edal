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

## Product imagery — `public/assets/products/<slug>/` (all GEN or DERIVED, sample only)

Twelve dresses × three frames (`01` full-length front, `02` three-quarter bodice detail, `03` full-length back with skirt), 960×1280 WebP, regenerated 1 Dec 2026 in one consistent world: each dress on a pale linen dress-form mannequin with a slim brass stand, in the same ivory-plaster, stone-arch, marble-floor boutique and the same warm afternoon light as the hero, so catalogue and campaign read as one shoot. Prompts follow the catalogue plan in `docs/CATALOGUE_PLAN.md`. Three products (Élodie, Celeste, Valentina) have additional colourways under `<slug>/<colour>/`; these are **DERIVED** recolours of the base frames made with the HSV mask script kept in the project scratchpad during development (hue shift on the garment mask only, background untouched). Alt text per frame lives on the product record.

| Slug | Base colour | Extra colourways |
|---|---|---|
| elodie, celeste, valentina | per seed | 2 recoloured each (see `services/data/seed/products.ts`) |
| amelie, aurora, camille, florence, isabelle, margot, rosalie, sofia, victoria | per seed | — |

## Usage-rights summary

| Class | Status | Action before launch |
|---|---|---|
| PDF-derived vectors and packaging crops | Client-owned artwork supplied for this project | None, keep as is |
| Generated imagery (campaigns, products, hero) | Created for layout demonstration; no model releases, not real products | Replace with brand photography; delete generated files; remove `sample` labels |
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
| `hero-day.webp` | A woman in profile on a sand ridge at Khor Al Adaid in a linen shirt dress, straw hat | Day dresses |

Sample campaign photographs (generated, 2 December 2026) written as location editorials on film: natural light, real places in and around Doha, imperfections kept, no face shown, every gown covered (sleeves, closed back) for the Doha market, settings cared-for, each figure whole and standing in the right third so the words have the calm left. A film finish is applied in the pipeline (a faint grain, lifted blacks, a touch less saturation) so they read as prints rather than renders. The earlier `banner-*.webp` files were removed; the `collection-*.webp` bands stay for the home page and the story page.

`campaigns/dress-portrait-bordeaux.webp` (1024 × 1280, 2 December 2026): the Bordeaux silk-satin gown in profile with its train, generated sample imagery, the hero of the story page at the owner's ask.
