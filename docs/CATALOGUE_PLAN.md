# LA EDEL — Full Catalogue Plan

*Proposed structure, categories, attributes and item list for the launch collection and the two seasons that follow. Everything here is a proposal for the business to confirm: names, colours and details are suggestions; prices are deliberately left blank. The twelve items marked ★ are the sample dresses already live on the demonstration site.*

A spreadsheet version of the item list is in `docs/catalogue-plan.csv` for pricing, stock and supplier notes.

---

## 1. Category structure

| # | Category | Slug | Status in code | Purpose |
| --- | --- | --- | --- | --- |
| 1 | Evening Dresses | `evening-dresses` | Active | Floor-length gowns for weddings, galas and formal dinners |
| 2 | Occasion Dresses | `occasion-dresses` | Active | Celebrations, engagements, Eid, graduations, special lunches |
| 3 | Everyday Elegance | `everyday-elegance` | Inactive since 8 Dec 2026 (no day dresses; evening gowns are grouped as `capes-and-sleeves` and `strapless-gowns` inside `evening-dresses`) | Midi and tailored day dresses for work, brunch and travel |
| 4 | Kaftans & Jalabiyas | `kaftans-jalabiyas` | Defined, inactive | Ramadan and Eid dressing, home gatherings, covered silhouettes |
| 5 | Bridal & Henna | `bridal-henna` | Defined, inactive | Henna night, engagement, women-only receptions, second-day looks |
| 6 | Hair Care | `hair-care` | Defined, inactive | Anticipated by the packaging document (drawer box) |

### Curated collections (cross-category edits)

| Collection | Slug | Contents |
| --- | --- | --- |
| New Arrivals | `new-arrivals` | Automatic: newest products |
| The Wedding Guest Edit | `wedding-guest` | Evening + Occasion pieces in jewel tones, champagne, ivory |
| The Eid Edit | `eid-edit` | Occasion + Kaftans in pastels, golds, embroidered details |
| Ramadan Evenings | `ramadan-evenings` | Kaftans, jalabiyas, covered occasion dresses |
| National Day | `national-day` | Bordeaux, pearl white and gold pieces |
| The Modest Edit | `modest-edit` | Any product with long sleeves + high neckline + full lining |
| Graduation | `graduation` | Column and midi dresses in ivory, black, navy |
| Signature Gifts | `signature-gifts` | Gift card and gift-ready pieces |

## 2. Product attributes (to add to every item)

The current product record holds name, description, details, category, colour, sizes, images, stock, featured/new flags and SEO text in English and Arabic. The following attributes are recommended so customers can filter by coverage and fit, which is how the Doha customer actually shops.

| Attribute | Values | Filter? |
| --- | --- | --- |
| Silhouette | A-line, column, mermaid, wrap, slip, shirt, kaftan, empire | Yes |
| Length | Floor, ankle, midi, knee | Yes |
| Sleeve | Sleeveless, cap, short, three-quarter, long, flutter | Yes |
| Neckline | High, boat, round, V, cowl, square, off-shoulder, halter | Yes |
| Coverage | Fully covered, covered with sheer sleeves, open back, strapless | Yes |
| Lining | Fully lined, partially lined, unlined | Shown on product |
| Fabric family | Satin, crepe, chiffon, velvet, lace, jersey, linen blend, lamé, organza | Yes |
| Embellishment | None, beaded, sequinned, embroidered, feathered | Yes |
| Occasion tags | Wedding, Eid, Ramadan, National Day, graduation, gala, brunch, office, travel | Yes |
| Colour family | Green, Bordeaux, neutral, metallic, pastel, black, blue, brown | Yes (existing colour filter) |
| Fit note | "Cut for height 165–175 cm; hem can be adjusted" (confirm per item) | Shown on product |
| Care | Dry clean / hand wash — confirm per fabric | Shown on product |
| Sizes | S, M, L now; propose XS–XXL for the real range | Yes |

## 3. Launch collection — item list

Colour names follow the brand's refined palette. Fabric and construction details are suggestions for the production brief, not verified specifications.

### 3.1 Evening Dresses (floor-length)

| Code | Name | Colour | Silhouette · neckline · sleeve | Fabric (proposed) | Coverage | Occasions |
| --- | --- | --- | --- | --- | --- | --- |
| LE-DR-001 ★ | The Élodie Dress | Emerald Green | A-line · cowl · sleeveless | Crepe | Open arms | Wedding, gala |
| LE-DR-003 ★ | The Victoria Dress | Black | Column · boat · long | Matte crepe | Fully covered | Gala, formal dinner |
| LE-DR-005 ★ | The Celeste Dress | Midnight Blue | Fitted · off-shoulder · sleeveless | Satin | Open shoulders | Wedding (women-only) |
| LE-DR-007 ★ | The Valentina Dress | Bordeaux | Wrap · V · sleeveless | Silk satin | Open arms | National Day, gala |
| LE-DR-012 ★ | The Margot Dress | Chocolate Brown | Column · cowl · thin straps | Satin | Open shoulders | Evening dinner |
| LE-DR-013 | The Hélène Gown | Edel Green | Column · high · long | Velvet | Fully covered | Winter wedding, gala |
| LE-DR-014 | The Noor Gown | Deep Gold | A-line · square · long sheer | Lamé with chiffon sleeves | Covered, sheer sleeves | Wedding, Eid evening |
| LE-DR-015 | The Léa Gown | Ivory | Column · boat · cap | Crepe with satin trim | Covered | Wedding guest, graduation |
| LE-DR-016 | The Soraya Gown | Plum | Mermaid · V · long | Stretch velvet | Covered | Gala |
| LE-DR-017 | The Clémence Gown | Sapphire | A-line · halter · sleeveless | Chiffon | Open arms | Gala, wedding |
| LE-DR-018 | The Dalia Gown | Black with gold embroidery | Column · high · long | Crepe, embroidered cuffs and neckline | Fully covered | Gala, formal |
| LE-DR-019 | The Inès Gown | Champagne | A-line · V · flutter | Pleated chiffon | Covered arms | Wedding, engagement |

### 3.2 Occasion Dresses

| Code | Name | Colour | Silhouette · neckline · sleeve | Fabric (proposed) | Coverage | Occasions |
| --- | --- | --- | --- | --- | --- | --- |
| LE-DR-002 ★ | The Amélie Dress | Champagne | A-line · cowl · straps | Satin | Open arms | Engagement, celebration |
| LE-DR-004 ★ | The Rosalie Dress | Dusty Rose | A-line · V · flutter | Chiffon | Covered arms | Eid, celebration |
| LE-DR-009 ★ | The Aurora Dress | Soft Gold | A-line · halter · sleeveless | Pleated lamé | Open shoulders | Eid evening, party |
| LE-DR-011 ★ | The Florence Dress | Pearl White | Slip · V with lace · straps | Silk satin, lace trim | Open arms | Henna night, celebration |
| LE-DR-020 | The Yasmine Dress | Sage | Wrap midi · V · long | Crepe | Covered | Eid, lunch |
| LE-DR-021 | The Lina Dress | Blush | A-line midi · round · cap | Organza over satin | Covered | Eid, engagement |
| LE-DR-022 | The Maryam Dress | Pearl Grey | Column · high · three-quarter | Crepe with pearl buttons | Fully covered | Eid, graduation |
| LE-DR-023 | The Aline Dress | Terracotta | Tiered midi · square · short | Linen-silk blend | Covered | Celebration lunch |
| LE-DR-024 | The Giselle Dress | Lavender | A-line · boat · long sheer | Chiffon | Covered, sheer sleeves | Eid, wedding lunch |
| LE-DR-025 | The Reem Dress | Bordeaux | Fit-and-flare midi · V · long | Satin crepe | Covered | National Day, celebration |

### 3.3 Everyday Elegance

| Code | Name | Colour | Silhouette · neckline · sleeve | Fabric (proposed) | Coverage | Occasions |
| --- | --- | --- | --- | --- | --- | --- |
| LE-DR-006 ★ | The Isabelle Dress | Ivory | Tailored midi · boat · short | Structured crepe | Covered | Office, lunch |
| LE-DR-008 ★ | The Sofia Dress | Sand Beige | Relaxed midi · round · short | Linen blend | Covered | Brunch, travel |
| LE-DR-010 ★ | The Camille Dress | Olive Green | Wrap midi · V · long | Fine knit | Covered | Office, dinner |
| LE-DR-026 | The Juliette Dress | Black | Shirt midi · collar · long | Crepe | Fully covered | Office |
| LE-DR-027 | The Ava Dress | Navy | Column midi · high · long | Ponte | Fully covered | Office, graduation |
| LE-DR-028 | The Élise Dress | Camel | A-line midi · round · three-quarter | Wool crepe | Covered | Winter day |
| LE-DR-029 | The Mila Dress | Ivory stripe | Shirt maxi · collar · long | Cotton poplin | Fully covered | Brunch, travel |
| LE-DR-030 | The Hana Dress | Dusty Blue | Pleated midi · V · short | Crepe de chine | Covered | Lunch |
| LE-DR-031 | The Celine Dress | Chocolate | Knit column midi · boat · long | Merino blend | Fully covered | Office, dinner |
| LE-DR-032 | The Nadia Dress | Sand | Belted maxi · round · long | Linen blend | Fully covered | Travel, resort |

### 3.4 Kaftans & Jalabiyas (Ramadan and Eid — proposed second season)

| Code | Name | Colour | Details | Fabric (proposed) | Occasions |
| --- | --- | --- | --- | --- | --- |
| LE-KF-001 | The Layla Kaftan | Edel Green | Gold-embroidered neckline and cuffs, side slits | Silk crepe | Ramadan, Eid |
| LE-KF-002 | The Zahra Kaftan | Bordeaux | Monogram-inspired embroidery at the placket | Velvet (winter) / crepe (summer) | Eid, National Day |
| LE-KF-003 | The Aya Jalabiya | Ivory | Pearl buttons, embroidered sleeve bands | Crepe | Eid morning |
| LE-KF-004 | The Mariam Kaftan | Soft Gold | Pleated front, tie belt | Lamé chiffon over satin | Eid evening |
| LE-KF-005 | The Sara Jalabiya | Dusty Rose | Delicate floral embroidery | Chiffon over satin | Ramadan gatherings |
| LE-KF-006 | The Hessa Kaftan | Black | Gold hairline piping, cape sleeves | Crepe | Ramadan evening |
| LE-KF-007 | The Farah Kaftan | Sage | Embroidered yoke, lightweight | Linen-silk | Summer gatherings |
| LE-KF-008 | The Dana Jalabiya | Pearl Grey | Minimal, square neckline, silver thread | Crepe | Eid |

### 3.5 Bridal & Henna (proposed second season)

| Code | Name | Colour | Details | Fabric (proposed) | Occasions |
| --- | --- | --- | --- | --- | --- |
| LE-BR-001 | The Jana Gown | Pearl White | Beaded bodice, long sheer sleeves | Tulle over satin | Women-only reception |
| LE-BR-002 | The Alia Gown | Ivory | Column, draped back, cap sleeves | Silk satin | Civil ceremony, second day |
| LE-BR-003 | The Henna Gown | Deep Gold | Hand-embroidered motifs, long sleeves | Lamé and embroidered tulle | Henna night |
| LE-BR-004 | The Rose Gown | Blush | Feather-trimmed hem, V neckline | Organza | Engagement |
| LE-BR-005 | The Maha Gown | Emerald | Sequinned column, high neckline | Sequinned tulle | Henna night |
| LE-BR-006 | The Reception Cape | Ivory | Detachable cape with gold piping, pairs with any gown | Organza | Reception |

### 3.6 Signature gifts and accessories (proposed)

| Code | Item | Details |
| --- | --- | --- |
| LE-GC-100 | Gift Card | Digital and boxed (card in the Bordeaux envelope with wax seal); amounts to be set |
| LE-AC-001 | The LE Silk Scarf | Bordeaux with monogram repeat (tissue pattern), hand-rolled edges |
| LE-AC-002 | The Velvet Clutch | Edel Green velvet, gold-tone clasp |
| LE-AC-003 | The Garment Bag | Edel Green with Bordeaux piping, as in the packaging document |

### 3.7 Hair Care (future, per packaging document)

| Code | Item | Packaging |
| --- | --- | --- |
| LE-HC-001 | Hair Oil | Drawer box, Bordeaux tray |
| LE-HC-002 | Hair Serum | Drawer box |
| LE-HC-003 | Hair Mist | Drawer box |
| LE-HC-100 | The Hair Care Set | Three pieces in the drawer box |

## 4. Colour story by season

| Season | Core | Accent | Neutral |
| --- | --- | --- | --- |
| Winter (Oct–Mar) | Edel Green, Bordeaux, Midnight Blue, Plum, Black | Deep Gold, Chocolate | Ivory, Pearl Grey |
| Ramadan & Eid | Sage, Blush, Lavender, Dusty Rose, Soft Gold | Bordeaux, Emerald | Ivory, Sand |
| Summer | Sand, Terracotta, Dusty Blue, Olive | Soft Gold | Ivory, Pearl White |

## 5. Photography and content required per item

- Front full-length, three-quarter back, two detail crops, one on-figure movement shot (3:4).
- English and Arabic name, 40–60 word description, three to five detail bullets, fabric, lining, care, fit note, model height and size worn.
- Coverage attributes and occasion tags.

## 6. Launch sequence (proposal)

1. **Launch:** the 12 live samples replaced by the 32 dresses in sections 3.1–3.3, with real photography and prices.
2. **Season 2 (ahead of Ramadan):** Kaftans & Jalabiyas, the Eid Edit, gift card.
3. **Season 3:** Bridal & Henna, accessories.
4. **Later:** Hair care in the drawer box.
