# "Our story" page: a study of structure, content and search (2 December 2026)

The owner asked whether the information on the story page is good and how its structure should serve search. This note records what was read, what the page had, and what was changed.

## 1. What the sources say

Marketing-blog guidance, read on 2 December 2026 (opinion, not search-engine documentation; Google's structured-data pages and schema.org were outside this session's network, so the markup below follows the schema.org vocabulary as published):

- An About page now shapes whether a business is cited by AI answers as well as by search; generative engines read it to decide whether a business is credible ([Jasmine Directory](https://www.jasminedirectory.com/blog/why-about-us-pages-are-the-most-important-seo-asset-in-2026/), [Practical Ecommerce](https://www.practicalecommerce.com/about-pages-shape-ai-visibility)).
- Language models skip promotional claims and keep facts: what the business does, who it serves, where it operates, concrete figures ([Practical Ecommerce](https://www.practicalecommerce.com/about-pages-shape-ai-visibility), [Search Engine Journal](https://www.searchenginejournal.com/how-to-write-about-page/410505/)).
- Open with one sentence that says what the business is and for whom; 300–500 words is a working length, under 200 reads as thin ([Morningscore](https://morningscore.io/about-us-page-seo/), [Wix](https://www.wix.com/seo/learn/resource/about-page-optimization)).
- Organization structured data belongs on the site once; the About page should point at it rather than repeat it ([Morningscore](https://morningscore.io/about-us-page-seo/)).
- Link to the About page from elsewhere on the site, and from it to the pages that answer the next question ([Wix](https://www.wix.com/seo/learn/resource/about-page-optimization), [Orbit Media](https://www.orbitmedia.com/blog/about-page-best-practices-examples/)).
- Trust comes from named people, their credentials, how things are made and by whom, and restraint in claims ([Orbit Media](https://www.orbitmedia.com/blog/about-page-best-practices-examples/), [Resident](https://resident.com/amp/story/resource-guide/2025/07/31/luxury-branding-lessons-from-digital-first-entrepreneurs-in-2025)).

## 2. What the page had

- 278 words of copy, and three of its paragraphs restated the same five facts (city, three kinds of dress, three sizes, the shapes and fabrics, the three colours).
- One H1 and an H2 per chapter: sound. Every photograph had an empty alt, so the pictures said nothing to search.
- The Organization markup is in the layout on every page; the story page added no page-level markup and no breadcrumb markup.
- No founder, no founding year, no word on who makes the dresses or where, no customer-care channel: the page cannot say these because the business has not confirmed them, and nothing was invented.

## 3. What changed

- **"What matters"** after the statement: four short promises a customer cares about (a fit that is yours; made for Doha's calendar; few shapes, done well; it arrives as a gift), each a sentence of plain facts and a link to the page that keeps the promise. This replaced a bare facts list, which the owner judged a spec sheet; the facts (city, sizes, delivery, languages, packaging) still appear in the sentences and in the Organization markup, so an engine can lift them. The pattern follows how houses write their story pages: a statement, then named values with a line each, then the products with links ([Oberlo](https://www.oberlo.com/blog/how-to-write-an-about-us-page), [Shopify](https://www.shopify.com/enterprise/blog/best-fashion-ecommerce-websites)).
- **"How to shop"** beside the fit chart: three views per dress, fabric and length on each product, measure in centimetres, the size guide, customer care once it is live. Links to the size guide and the FAQ.
- **Alt text** on every photograph that carries meaning: the collection tiles, each shape, each fabric, each colour, each occasion, the hero.
- **AboutPage JSON-LD** on the page (name, description, language, primary image, breadcrumb list) whose `about` and `mainEntity` point by `@id` at the Organization declared once in the layout, which now carries that `@id`. Nothing is repeated.
- **Purpose-made imagery** for the fabrics (five macro swatches) and the colours (three stills), so the chapters show what they name.
- Word count is now about 420 in English, within the working range, with no fact added that the business has not stated.

## 4. What the owner should supply, to make the page strong

Each of these would add a line to the facts list and a short paragraph, and a property to the Organization markup, once confirmed:

1. Founding year and founder (name and a line on their background): `foundingDate`, `founder`.
2. Where the dresses are made and by whom (atelier, partners, country): the "How it is made" paragraph the page lacks.
3. The delivery promise (areas, days, fees): replaces "to be confirmed".
4. Customer-care channels (WhatsApp number, email, hours): `contactPoint`, and the "once it is live" hedges go.
5. Social accounts: `sameAs` (already wired to the settings).
6. Press or stockist mentions, if any: a trust line.

Until then the page states only what the dictionaries already said, with hedges kept.
