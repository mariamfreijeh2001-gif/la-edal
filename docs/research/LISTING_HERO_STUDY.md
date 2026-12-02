# Listing-page headers: a study before the change (2 December 2026)

The owner rejected the shop header (a portrait photograph of a model forced into a wide frame, cropped at the waist and the neck) and asked that every page reached from the main navigation (new arrivals, the dresses pages, the collections page, our story) open in a way that fits, with a study first.

## 1. How the houses open a listing page

Read 2 December 2026, with the sites themselves bot-walled from this session (see `docs/QA_REPORT.md` §2), so from published analyses and from the houses' pages as they are generally known:

- Baymard's luxury benchmark finds most luxury sites only "decent" at listing UX, and its collection-page examples show the same shape again and again: a title, at most a line, and the products within the first screen ([Baymard](https://baymard.com/research-articles/2021-luxury-ecommerce-benchmark), [Baymard collection-page examples](https://baymard.com/ecommerce-design-examples/collection-page)).
- Smart Insights: category pages take the most traffic, so the first view matters, and a banner image helps the shopper know which category they are in, provided it does not push the products away ([Smart Insights](https://www.smartinsights.com/conversion-optimisation/product-page-optimisation/category-page-best-practices/)).
- Houses such as The Row, Totême and Khaite open a category with the title alone; Zimmermann, Net-a-Porter and Matches use a slim, full-width campaign band composed for that width, with the title under or beside it, never a portrait crop.

## 2. The rules drawn from it

1. **The photograph must be composed for the shape it is shown in.** A wide band (about 7:3) for a wide header; never a portrait photograph cropped to a band.
2. **Slim and full-bleed, but tall enough for the subject.** A 7:3 photograph shown full-width needs about 42 % of the screen height on a laptop (between 300 and 480 px) to keep a dress from head to knee with the crop biased to the top; at 30 % the heads were cut. On phones the band is 16:9. The products still begin within the first screen.
3. **The words sit under the band, on ivory**, not over the picture: breadcrumbs, eyebrow, title, one line. No gradient scrim.
4. **One treatment for every listing page**, so the shop, new arrivals, the three categories and the collections page read as one family.
5. **A picture of its own for each page** that says what the page is: a row of several dresses for all dresses, two newly arrived dresses by the window for new arrivals, three dresses in three arches for the collections, and the existing bands for evening, occasion and day.

## 3. What was done

- Three wide photographs (1792 × 768, sample imagery, generated through Figma as before) were made for the shop, new arrivals and the collections page, registered in `docs/ASSET_REGISTER.md`.
- `CollectionPage` opens with the full-bleed band and the words under it; the collections page uses the same opening.
- The story page keeps its split hero (the whole gown contained beside the title), which the owner accepted.

## 4. Second pass (2 December 2026): a proper hero

The owner rejected the slim band too: on a wide laptop it still cut the dresses. The fault was in the photographs, which were composed edge to edge, so any frame that was not exactly 7:3 cut them. The second pass changes the photographs and the frame together:

- **Photographs composed with air.** Six new heroes (shop, new arrivals, collections, evening, occasion, day), each 7:3 with the dresses occupying only the middle band of the height and generous ceiling above and floor below, so the frame can lose up to a fifth at the top and bottom and the dresses stay whole. Compositions with the dresses on the right third give the words a quiet left two-thirds.
- **The frame.** Full-bleed, 7:3 where the screen allows, capped at 76 % of the screen's height and never under 440 px; the crop sits at 45 % so a shorter frame loses ceiling and floor, not dresses. On phones the same photograph fills a 4:5 frame, focused on the dresses (centre for the symmetrical compositions, right of centre for the others).
- **The words over the picture**, on a soft green shade at the lower edge: breadcrumbs, eyebrow, title, the number of dresses, one line. This is the language of the home hero the owner approved, so the site opens its pages one way.
- References that use this shape on listing pages: Zimmermann's and Needle & Thread's collection pages open on a wide campaign photograph with the title over or under it ([Needle & Thread collections](https://me.needleandthread.com/collections/day-dresses.oembed?page=7)); multi-brand listings such as The Outnet and Net-a-Porter open with the title alone ([The Outnet](https://www.theoutnet.com/en-gb/shop/designers/needle-thread/clothing/dresses), [Net-a-Porter](https://www.net-a-porter.com/en-gb/shop/designer/self-portrait/clothing/dresses)). A house with its own photography uses the former.

## 5. Third pass (2 December 2026): campaign photographs, a hero that fills the screen

The owner did not like the salon scenes with mannequins ("shop windows") and asked that the hero fit the screen. Houses photograph their heroes with a woman wearing the dress, so the six heroes are now campaign photographs: one figure in each dress, seen from behind or in profile so no face is invented, whole from head to hem, standing in the right third of a calm setting that nods to Doha (pointed arches and mashrabiya light, a marble stair, a dusk skyline across the water, a loggia to a garden, a terrace to the sea; three figures in three arches for the collections). The hero fills the screen under the header (the whole viewport height less the announcement bar and the header, never under 560 px), which fits a 7:3 photograph by height: the figure is never cut, and on screens narrower than 7:3 only the calm sides are trimmed, the crop held on the figure. On phones the hero takes seven-tenths of the screen. The words stay over the lower edge.

## 6. Fourth pass (2 December 2026): photographs, not renders

The owner asked that the heroes not look like AI. The tells of a generated hero are the render's perfection: flawless marble, symmetrical halls, glossy even light, nothing out of place. A real campaign is shot on location, on film or with that look, in natural light, with the accidents of a place left in. The six heroes were written that way and remade: real places in and around Doha (a limestone street in Msheireb, a rooftop over the old town, the Katara arcade, the Corniche at blue hour, a Souq Waqif alley, the sand at Khor Al Adaid), a named film stock, available light, grain, a crooked horizon, dust, a cat on a step, a lens flare; the figure still from behind or in profile, whole, in the right third. In the pipeline each receives a film finish (a faint luminance grain, lifted blacks, a touch less saturation). The hero's frame is unchanged from §5.

## 7. Fifth pass (2 December 2026): modesty and a proper setting

The owner rejected the rooftop scene with peeling walls and found an open-backed gown too revealing. Two rules are now fixed for every image on the site: the dress is covered (sleeves, a closed back, no straps), as the house's own catalogue favours and the market expects; and the setting is cared-for, real but never shabby. The shop, new arrivals and evening heroes were remade to those rules (Msheireb with olive trees, the Museum of Islamic Art arcade, the Corniche), and the rules are kept in the project memory so later sessions do not slip.
