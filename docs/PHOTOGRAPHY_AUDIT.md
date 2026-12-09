# The real photography: audit (2 December 2026)

What the owner pushed under `laedel-media/`, what each file is, how the files group into products, what is ambiguous and needs the owner's word, and how the images were prepared for the site. The originals are kept exactly as received; nothing in any photograph has been altered.

## 1. What arrived

| Where | Files | What they are |
| --- | --- | --- |
| `laedel-media/dresses/` | 21 photographs named by style code (`SS082` to `SS654`), 18 PNG at 1024 × 1024 and 3 JPG at 1440 × 1440 | Gowns on a dress form against a plain white or pale grey background, one photograph per style and colour, front view only |
| `laedel-media/dresses/` | 2 WhatsApp JPEGs at 1024 × 1536 | Campaign photographs: a model in a beaded gown on a deep green backdrop with the LA EDEL wordmark at the foot |
| `laedel-media/` | 1 WhatsApp JPEG | The LA EDEL wordmark on green (a logo image, not a photograph) |
| `laedel-media/white dresses/` | a zip of 7 WhatsApp JPEGs, 960 to 1080 px | Bridal gowns: two on a dress form in a studio, five on a model in a palazzo interior |
| `laedel-media/` | `LaEdel_Packaging_System.pdf`, 19 pages | The packaging system: bags, dress box, drawer box, tissue, envelope, card, tag, garment bag, monogram, colour, typography, specifications |

No orientation problems: every file reads upright. No exact duplicates.

## 2. The gowns, grouped

Each style code is one product. A colour suffix on the file name is a colourway of the same product. Read from the photographs:

| Code | Colourways | What the photograph shows |
| --- | --- | --- |
| SS082 | one (dusty rose) | Fully beaded column, jewelled neckline, feathered cape sleeves and feather trim |
| SS236 | cream, pink | Beaded corset column with a ruffled organza overskirt and train |
| SS239 | blue, pink | Strapless bodice with floral appliqué, tulle skirt, a sheer cape from a high collar |
| SS246 | one (lilac) | Strapless column with beaded drape and two large organza roses at the shoulders, organza streamers |
| SS255 | one (pale blue) | Beaded strapless column with a fringed peplum |
| SS257 | one (champagne) | Ruffled organza ball gown, beaded lattice bodice |
| SS296 | one (pastel multicolour) | Embroidered ball gown in pink, yellow and blue, square neck, cap sleeves |
| SS363 | one (silver) | Two pieces: long-sleeve beaded crop top and a tiered feathered skirt |
| SS367 | one (blush) | Beaded corset bodice with sheer cape sleeves, chiffon skirt |
| SS480 | green, pink | Strapless floral-embroidered bodice, pleated chiffon skirt, matching stole |
| SS506 | one (silver) | Beaded lattice column with a pale blue organza stole |
| SS508 | one (white) | Beaded strapless gown, long sheer cape sleeves, tulle skirt |
| SS523 | one (ivory) | Beaded column with sheer cape sleeves |
| SS534 | one (pale blue) | Beaded column with floral embroidery and a pink stole |
| SS557 | one (silver grey) | Beaded gown with a jewelled high neck, cape sleeves, tulle overlay |
| SS558 | one (silver grey) | Beaded strapless gown with a high collar, detached sleeves and a square train |
| SS643 | one (blush) | Mermaid gown with three-dimensional flowers and puffed cap sleeves |
| SS654 | one (cream) | Tiered lace gown with three-dimensional flowers and sheer cape sleeves |

Eighteen products, twenty-one photographs. Every one is an evening or occasion gown; none is a day dress.

## 3. The bridal set (needs the owner's word before products are made)

From the zip, grouped by what the pictures show:

- **Bridal A**: `11.09.08 (1)` and `11.09.09` are the same blush ball gown with silver embroidery on a dress form, front and back (the back shows the lace-up). One product, two views.
- **Bridal B**: `11.09.08 (2)`, `11.09.08` and `11.09.09 (1)` are the same white lace long-sleeve ball gown on a model in a palazzo interior, three angles. One product, three views.
- **Bridal C**: `11.09.08 (3)` is a white lace mermaid with a long train, on a model, side-back view. Likely a separate product.
- **Bridal D**: `11.09.08 (4)` is a white gown with a cathedral veil and a lace train, back view, on a model. Likely separate from B and C; the front is not shown.

Flagged rather than decided: whether C and D are two gowns or one; whether these are LA EDEL's own gowns for sale, or inspiration; and under which category they sit (the site has no bridal category today).

## 4. The campaign photographs

The two model photographs on the green backdrop carry the LA EDEL wordmark and are the house's own campaign imagery. `10.36.44 AM (1)` shows a taupe beaded long-sleeve gown with a feathered skirt; `10.36.44 AM` shows a mauve beaded gown with a feathered skirt, close to SS082 but not plainly the same dress. They are 1024 × 1536, enough for a phone hero and a half-width campaign panel, not for a full-screen desktop hero. Flagged: are these two gowns in the collection, and may they replace the generated campaign imagery on the home page?

## 5. Quality and consistency

- Resolution is adequate for product cards and the product page (the site serves up to 1200 px wide for a product image) and tight for a full-bleed hero.
- Backgrounds differ: pure white for most PNGs, pale grey for `SS296`, `SS523`, `SS534`; the three are also JPEGs with a softer tone. Dress forms differ: most are the same linen form on a brass stand; `SS363` stands on a black rolling base; `SS506` is a white mannequin with arms. These differences will show on the shop grid. Flagged for the owner: whether to reshoot those three on the same form, or accept the difference. Nothing was retouched.
- One view per gown. The product page was built for three views (front, detail, back); with one photograph the gallery shows one, and the "shown in three views" line in the copy must go until more photographs exist.

## 6. How the website versions were made

The site's product frames are 3:4. The photographs are square. Cropping a square to 3:4 would cut the trains and the ruffles, so instead each photograph was placed whole on a 3:4 canvas, the extra canvas filled with that photograph's own background colour (the median of its outer border), and saved at 1200 × 1600 WebP under `public/assets/products/<code>/<colour>/01.webp` (no colour folder for a single colourway). The build then makes every smaller size it needs. The originals under `laedel-media/` are untouched and stay in the repository as the master copies; the bridal set and the campaign photographs are not placed until the owner answers §3 and §4.

## 7. The owner's decisions (2 December 2026) and what was built from them

The owner answered: *"use style codes as names for now, all evening gowns"* and *"keep day dress, will add later, keep your images for daily, or replace with white dress section"*. Built accordingly:

1. **Names**: every gown is shown by its style code (SS082 …) as its name and its reference, until names exist.
2. **Prices and stock**: still placeholders. Every product is QAR 100 with four units per size (S, M, L) in the seed, so the shop and the test checkout work; the owner's prices, stock and made-to-order list replace these in the seed or from the admin.
3. **Categories**: *Evening dresses* holds the eighteen photographed gowns. *White dresses* replaces *Occasion dresses* (no real occasion dress exists) and holds the four gowns from the white-dress zip (§3), shown by provisional codes WD01 to WD04 that were assigned here, not by the house. *Day dresses* stays, with the three generated sample dresses (Isabelle, Sofia, Camille) kept and labelled "Sample" until the real day dresses arrive. The other nine sample dresses and their imagery were removed.
4. **The white dresses**: grouped as §3 reads them (A = WD01, two views; B = WD02, three views; C = WD03; D = WD04). Still to confirm by the owner: that these are LA EDEL's own gowns and photographs (two are model shots in a palazzo interior and one a studio shot with a veil; nothing on the site may use another house's photography), whether C and D are two gowns or one, their codes and prices. The white-dresses listing hero is a diptych of the two palazzo photographs; phones get the back view alone. The home, collections and story pages use the same photographs for the white-dresses panel.
5. **The campaign photographs** (§4): tried as the heroes on 2 December and withdrawn the same day: at 1024 px wide they go soft when stretched to a full screen, and the owner asked for the previous high-quality heroes back and for generated imagery where it is better. They now appear only where they display at or below their native size: the social-sharing image and the new-arrivals card on the collections page. The home, shop, evening, new-arrivals, collections and day heroes, the evening band and the story hero are the approved generated location and studio images again; the campaign panel on the home page is a newly generated beading-and-feathers detail (no face), and the five fabric swatches on the story page were regenerated as macro photographs of beading, organza, chiffon, lace and feathers in the earlier style.
6. **Reshoots** (§5): not decided; the five gowns on different forms or backgrounds stay as they are.

Also from the real photographs: the story page's shape photographs are SS082 (column), SS257 (ball gown), SS643 (mermaid) and SS363 (two-piece). The website versions of the gowns were remade on 2 December closer to the dress: each photograph's own empty background is trimmed to the dress's bounding box (nothing of the dress is cut), then placed whole on the 3:4 canvas with a 5% margin; the product page shows one view fitted to the screen with thumbnails to switch. The copy that described the sample catalogue (silk-satin, crepe, "three colours", "three views", open backs) was rewritten to describe what the photographs show.

## 8. The gowns on the body (8 December 2026)

The owner asked for AI images of models wearing the photographed gowns, generated from the photographs already on the platform, and set the order of each product gallery: **first** the generated front view on a model, **second** the generated rear view, **third** the photograph of the gown on its form. Until a front view exists the photograph stays first and the rear view follows it.

- **Made so far**: rear views of SS082, SS236 (cream) and SS557, generated with Nano Banana 2.1 through Figma Weave (image-to-image from the product photograph, 2K, 3:4), at 10 credits each. Stored as `public/assets/products/<code>[/<colour>]/worn-back.webp` (1600 × 2143), carried in the seed by `worn: ["back"]` on the colourway, given the image kind `worn`, alt text that says it is an AI visualisation, and a small "Visualised on the body" caption on the site. The gowns themselves are faithful to the photographs (colour, beading, feathers, silhouette); the model was told to look away, which the model read as a rear view.
- **Front views made by the owner** (8 December 2026, later the same day): the owner generated front views by hand in the Gemini app from the product photographs, using the prompt in `docs/research/on-body-render-prompts.md`, and sent them here. Placed as `worn-front.webp` (864 × 1152) for SS246, SS255, SS257, SS296, SS363, SS367, SS480 (green and pink), SS506, SS508 and SS534; each now leads its gallery, with the photograph behind it. A second batch the same day added SS082, SS523, SS534 (the first batch's scalloped pink-and-blue gown turned out to be SS523, not SS534), SS557, SS558, SS643 and SS654. The SS082 front view keeps the colour, beading and feathers but shows fitted long sleeves instead of the feathered cape sleeves of the photograph; the owner may replace it. A third batch the same day added front views of WD01, WD02, WD03 and WD04 and rear views of SS534, SS558, SS643, WD02 and WD03 (rear views sent by the owner are placed as `worn-back.webp` at 864 × 1152 and the colourway gets `worn: ["front", "back"]`). Six files in that batch were byte-for-byte repeats of the second batch and were not placed twice; the owner's own rear view of SS557 was not used because the Weave rear view already in place is larger, and a long-sleeved beige gown that matches no catalogue entry is unplaced. A fourth batch added the front views of SS236 (cream and pink) and SS239 (blue and pink), so every colourway now opens on the model, and replaced the SS082 front view with one that keeps the feathered cape sleeves of the photograph. From the same day the on-body front views also stand in for the dress-form photographs wherever a gown is pictured outside its own gallery: the homepage collection arches and occasion cards, the About page shapes and occasions, the Collections page portraits and the category card images in the seed. Still to come from the owner: rear views of SS236 pink, SS239, SS246, SS255, SS257, SS296, SS363, SS367, SS480, SS506, SS508, SS523, SS654, WD01 and WD04.
- **Not yet made by API**: the 17 missing rear views. The owner approved 25 front views with Nano Banana at 3 credits each (75 credits), but Weave's free plan allows two model runs per account and the trial had used them: all 25 runs were refused before anything was spent. They can be run as soon as the Weave plan is upgraded (https://app.weavy.ai); the source photographs are already public in the Supabase bucket under `products/renders/source/` and the prompts are in `docs/research/on-body-render-jobs.json` (one description per colourway, from the catalogue alt text).
- **Two-colour dresses on the listings** (8 December 2026): SS236, SS239 and SS480 show their two swatches beside the price on every product card, on phones as well as desktop; choosing one swaps the card to that colour's on-body view and opens the product page on it. The live database holds 33 on-body images.
- **The owner's hero pictures** (9 December 2026): seven wide renders of the gowns on models in a marble hall are the desktop heroes of the home page, Evening dresses, Capes and sleeves, Strapless gowns, All dresses and New arrivals, and nine portrait renders sent the same day are the phone heroes of those pages and of White dresses and Collections (one portrait per page, the second SS534 picture unused). Four hall shots with a small figure were cut in around her so the face and bodice sit above the hero copy; the home hero on phones grew to 90 % of the screen and is anchored to the top of the picture for the same reason. See `docs/ASSET_REGISTER.md`.
- **Honesty**: the generated views are labelled as visualisations in the alt text and on the image. Nothing generated replaces a photograph; the dress-form photograph stays in every gallery.

