# Phone experience audit — 1 December 2026

Captured on an iPhone 13 viewport (390 × 844) against the production build at commit 43ee673 with the new boutique imagery. Screens reviewed: home (EN/AR), shop, category, product, bag, checkout, menu, filter sheet, About, Experience, FAQ, Contact. The owner's verdict was "a big no", and on a fresh look the verdict is fair. The problems are structural, not cosmetic.

## 1. What is wrong

### Three fixed layers eat the screen
- Header (56 px) + announcement bar (28 px) at the top, tab bar (64 px) at the bottom, and on the product page a sticky buy bar (60 px) on top of the tab bar. On a product page the customer sees the dress through a 636 px letterbox out of 844 px. No luxury site on the mobile web stacks three bars; Net-a-Porter, Ounass and Mytheresa use one header and, at most, one contextual sticky action.
- The tab bar duplicates the header: Menu/Search/Bag already live in the header, and Home/Shop/Search/Wishlist/Bag repeat them below. It reads as an app template, not a boutique.

### The home page is a 10,600 px scroll
- Seven numbered "chapters" (01 Philosophy, 02 ... ) with a watermark monogram, an eyebrow, a display headline and a gold rule each. The pattern repeats seven times. On a phone that is 12 screens of mostly type on green before the footer.
- Headlines such as "Beautifully, uniquely you." and "The art of elegance" and "Elegance in every detail" are the exact phrases that mark AI-written luxury copy. They say nothing about the dresses or Doha.
- Full-bleed solid green sections with centred text occupy roughly 40 % of the page height with no product in them.

### The purchase panel is a stack of five controls
- Colour → Size → Quantity stepper → Add to Bag → Buy Now → Add to Wishlist, then a grey delivery disclaimer, then the price appears again inside a second sticky bar. Luxury dress sites show one primary action and no quantity stepper on the product page (one dress per order line is the norm; quantity lives in the bag).
- Two different "sizes" affordances: size buttons in the panel and a "SIZE" button in the sticky bar. The customer has to learn two patterns for one decision.
- The delivery disclaimer sits between the actions and the description with a truck icon, which is a utility-app convention.

### Cards and chips read as an app template
- Every product card carries a "NEW" pill, a circular wishlist button, a row of colour dots, and a price. That is four decorations per card. Toteme, Khaite and The Row cards show the image, the name and the price only.
- The shop toolbar ("12 DRESSES · FILTERS · FEATURED ⌄") is fine, but the filter sheet uses checkbox rows, size boxes, colour chips and a two-button footer: three control styles in one sheet.

### Empty and system states are over-designed
- The empty bag, the empty checkout and the 404 all centre a gold-ringed LE monogram with a two-line headline. A monogram as a placeholder icon is a brand-template tell. Real houses use a sentence and a link.
- The checkout opens with "Checkout" (display size), "Checkout as a guest", "Secure checkout" with a tick icon, then a yellow test-mode notice, then the empty state. Four messages before any content.

### Typography on phones
- Display headlines at 36–40 px in Castoro Titling wrap to three and four lines ("A world of timeless elegance.") and dominate every screen. On real luxury sites the phone H1 is 24–30 px and most of the page is 14–15 px body.
- Arabic: Amiri at the current sizes looks correct for body, but the display headlines in Amiri Bold with letter-spacing removed sit awkwardly at the same optical size as the Latin. Prices use Latin digits correctly.

### Motion and decoration
- Staggered fade-ins on the menu items, reveals on every section, a watermark monogram behind headlines, gold rules under every heading, the numbered chapter marks, the hero dots. The reduced-motion path works, but the default is too busy for a dress house.

## 2. What is right and should stay
- One sticky header, centred wordmark, language switch at the end. The header itself is correct.
- Two-column product grid at 3:4, hairline toolbar, filter sheet as a bottom sheet with a result count.
- Swipe gallery with a counter on the product page; accordions for details, care and delivery.
- Logical properties and RTL mirror correctly; Arabic body text is legible; prices in Latin digits with the QAR code.
- Checkout form field order, input types and inline validation.

## 3. Direction (to be confirmed by the research reports)
1. One header, no tab bar. Contextual sticky action only on the product page, and it replaces (not duplicates) the panel when the panel scrolls out.
2. Home page in five short screens: hero with one line and one link, a product rail, one editorial image with two lines, the three categories as a list, the packaging as a single photo with a line, the footer.
3. Product page: gallery, name + price, colour (named, not dots), size row with the guide link, one green button, wishlist as a text link, accordions. Quantity stays in the bag.
4. Cards: image, name, price. Colour count as text ("3 colours"). No pills; "New" as a 10 px label above the name.
5. Headlines 26–30 px on phones, body 15 px, labels 11 px. Arabic headlines in Amiri at 0.9 × the Latin size with 1.5 line-height.
6. Remove: monogram watermark, numbered chapter marks, gold rules under headings, staggered menu motion, the empty-state monogram, the "Secure checkout" tick, the second sticky bar.
7. Copy: rewrite every headline and eyebrow to name a thing (a dress, a place, a time, a service) instead of a virtue.
