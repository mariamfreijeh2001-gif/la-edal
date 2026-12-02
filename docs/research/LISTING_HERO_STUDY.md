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
