# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storefront.spec.ts >> storefront smoke >> phone shell: one header, sticky buy bar opens the size sheet, filter sheet, checkout summary and sticky place-order
- Location: tests/e2e/storefront.spec.ts:55:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByTestId('sticky-add')
    - locator resolved to <button type="button" data-testid="sticky-add" class="btn-primary min-h-11 px-6 py-2.5">Add to bag</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
      - waiting 100ms
    115 × waiting for element to be visible, enabled and stable
        - element is visible, enabled and stable
        - scrolling into view if needed
        - done scrolling
        - element is outside of the viewport
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#main"
    - banner [ref=e4]:
      - generic [ref=e5]:
        - button "Menu" [ref=e7]
        - link "LA EDEL — home" [ref=e10] [cursor=pointer]:
          - /url: /en
          - img "LA EDEL" [ref=e11]
        - generic [ref=e12]:
          - button "Search" [ref=e13]
          - button "Shopping bag" [ref=e17]
    - main [ref=e21]:
      - generic [ref=e22]:
        - navigation "Breadcrumb" [ref=e24]:
          - link "Evening dresses" [ref=e25] [cursor=pointer]:
            - /url: /en/evening-dresses
        - generic [ref=e28]:
          - generic [ref=e30]:
            - generic [ref=e31]:
              - list "Zoom" [ref=e32]:
                - listitem [ref=e33]:
                  - button "Zoom" [ref=e34]:
                    - img "The Élodie Dress in Emerald Green, full-length front view (sample imagery)" [ref=e35]
                - listitem [ref=e36]:
                  - button "Zoom" [ref=e37]:
                    - img "The Élodie Dress in Emerald Green — bodice and neckline detail" [ref=e38]
                - listitem [ref=e39]:
                  - button "Zoom" [ref=e40]:
                    - img "The Élodie Dress in Emerald Green — skirt and fabric detail" [ref=e41]
              - paragraph: 1 / 3
            - generic [aria-hidden]: Sample
          - generic [ref=e42]:
            - generic [ref=e43]:
              - paragraph [ref=e44]: Evening dresses
              - heading "The Élodie Dress" [level=1] [ref=e45]
              - paragraph [ref=e46]: QAR 100
              - generic [ref=e48]:
                - paragraph [ref=e49]:
                  - text: Colour
                  - generic [ref=e50]: — Emerald Green
                - radiogroup "Colour" [ref=e51]:
                  - radio "Emerald Green" [checked] [ref=e52]
                  - radio "Midnight Blue" [ref=e54]
                  - radio "Bordeaux" [ref=e56]
              - generic [ref=e58]:
                - generic [ref=e59]:
                  - generic [ref=e60]: Size
                  - link "Size guide" [ref=e61] [cursor=pointer]:
                    - /url: /en/size-guide
                - radiogroup "Size" [ref=e63]:
                  - radio "S" [ref=e64]
                  - radio "M" [ref=e65]
                  - radio "L" [ref=e66]
              - generic [ref=e67]:
                - button "Add to bag" [ref=e68]
                - button "Add to wishlist" [ref=e71]
              - paragraph [ref=e75]: Delivery times, fees and the returns policy will be confirmed before launch. See Shipping and delivery and Returns and exchanges for the current templates.
              - generic [aria-hidden]:
                - generic:
                  - generic:
                    - paragraph: The Élodie Dress
                    - paragraph: QAR 100
                  - button: Add to bag
            - generic [ref=e76]:
              - generic [ref=e77]:
                - generic [ref=e78]:
                  - button "Description" [expanded] [ref=e79]
                  - paragraph [ref=e86]: An elegant statement in deep emerald, featuring a flowing silhouette and a refined feminine aesthetic. A beautiful choice for memorable evenings and special celebrations.
                - generic [ref=e87]:
                  - button "Product details" [ref=e88]
                  - list [ref=e93]:
                    - listitem [ref=e94]: Floor-length evening silhouette
                    - listitem [ref=e95]: Draped cowl neckline
                    - listitem [ref=e96]: Softly flowing skirt
                    - listitem [ref=e97]: "Colour: Emerald Green · Midnight Blue · Bordeaux"
                - generic [ref=e98]:
                  - button "Care" [ref=e99]
                  - paragraph [ref=e104]: Care instructions will be confirmed with the final collection.
                - generic [ref=e105]:
                  - button "Delivery and returns" [ref=e106]
                  - paragraph [ref=e111]: Delivery times, fees and the returns policy will be confirmed before launch. See Shipping and delivery and Returns and exchanges for the current templates.
              - paragraph [ref=e112]: Sample product — demonstration catalogue. Photography, price and availability are placeholders.
              - complementary [ref=e113]:
                - generic [ref=e116]:
                  - paragraph [ref=e117]: What arrives
                  - heading "Every dress arrives as a gift." [level=2] [ref=e118]
                  - paragraph [ref=e119]: Edel Green box with a gold frame · Bordeaux velvet band and wax seal · Monogram tissue and a thank-you card · Garment bag on a silk cord
                  - link "See the packaging" [ref=e120] [cursor=pointer]:
                    - /url: /en/experience
                  - paragraph [ref=e121]: Packaging concept — shown ahead of production.
        - generic [ref=e123]:
          - heading "You may also like" [level=2] [ref=e124]
          - generic [ref=e125]:
            - article [ref=e126]:
              - link [ref=e127] [cursor=pointer]:
                - /url: /en/products/victoria-dress
                - img "The Victoria Dress in Black, full-length front view (sample imagery)" [ref=e129]
                - generic [ref=e130]:
                  - paragraph [ref=e131]: New
                  - generic [ref=e132]:
                    - heading "The Victoria Dress" [level=3] [ref=e133]
                    - paragraph [ref=e134]: QAR 100
                  - generic [ref=e135]:
                    - paragraph [ref=e136]: Black
                    - button "Add to bag" [ref=e137]
            - article [ref=e138]:
              - link [ref=e139] [cursor=pointer]:
                - /url: /en/products/celeste-dress
                - img "The Celeste Dress in Midnight Blue, full-length front view (sample imagery)" [ref=e141]
                - generic [ref=e142]:
                  - paragraph [ref=e143]: New
                  - generic [ref=e144]:
                    - heading "The Celeste Dress" [level=3] [ref=e145]
                    - paragraph [ref=e146]: QAR 100
                  - generic [ref=e147]:
                    - paragraph [ref=e148]: 3 colours
                    - button "Add to bag" [ref=e149]
            - article [ref=e150]:
              - link [ref=e151] [cursor=pointer]:
                - /url: /en/products/valentina-dress
                - img "The Valentina Dress in Bordeaux, full-length front view (sample imagery)" [ref=e153]
                - generic [ref=e154]:
                  - paragraph [ref=e155]: New
                  - generic [ref=e156]:
                    - heading "The Valentina Dress" [level=3] [ref=e157]
                    - paragraph [ref=e158]: QAR 100
                  - generic [ref=e159]:
                    - paragraph [ref=e160]: 3 colours
                    - button "Add to bag" [ref=e161]
            - article [ref=e162]:
              - link [ref=e163] [cursor=pointer]:
                - /url: /en/products/margot-dress
                - img "The Margot Dress in Chocolate Brown, full-length front view (sample imagery)" [ref=e165]
                - generic [ref=e166]:
                  - paragraph [ref=e167]: New
                  - generic [ref=e168]:
                    - heading "The Margot Dress" [level=3] [ref=e169]
                    - paragraph [ref=e170]: QAR 100
                  - generic [ref=e171]:
                    - paragraph [ref=e172]: Chocolate Brown
                    - button "Add to bag" [ref=e173]
    - contentinfo [ref=e174]:
      - generic [ref=e175]:
        - generic [ref=e176]:
          - generic [ref=e177]:
            - img "LA EDEL" [ref=e178]
            - paragraph [ref=e179]: Evening, occasion and day dresses in Edel Green, Bordeaux and gold. A dress house in Doha.
          - group [ref=e181]:
            - generic [ref=e182] [cursor=pointer]:
              - heading "Shop" [level=2] [ref=e183]
              - generic [aria-hidden] [ref=e184]: +
          - group [ref=e186]:
            - generic [ref=e187] [cursor=pointer]:
              - heading "Customer care" [level=2] [ref=e188]
              - generic [aria-hidden] [ref=e189]: +
          - generic [ref=e190]:
            - heading "The house" [level=2] [ref=e191]
            - list [ref=e192]:
              - listitem [ref=e193]:
                - link "Our story" [ref=e194] [cursor=pointer]:
                  - /url: /en/about
              - listitem [ref=e195]:
                - link "The packaging" [ref=e196] [cursor=pointer]:
                  - /url: /en/experience
          - generic [ref=e197]:
            - heading "Legal" [level=2] [ref=e198]
            - list [ref=e199]:
              - listitem [ref=e200]:
                - link "Privacy policy" [ref=e201] [cursor=pointer]:
                  - /url: /en/privacy
              - listitem [ref=e202]:
                - link "Terms and conditions" [ref=e203] [cursor=pointer]:
                  - /url: /en/terms
        - generic [ref=e204]:
          - paragraph [ref=e205]: Copyright © 2026 LA EDEL. All rights reserved.
          - paragraph [ref=e206]: Demonstration storefront — sample products and test prices.
  - alert [ref=e207]
  - button [aria-hidden]
```

# Test source

```ts
  1   | import { expect, test } from "@playwright/test";
  2   | 
  3   | test.describe("storefront smoke", () => {
  4   |   test("home renders both locales with the expected direction", async ({ page }) => {
  5   |     await page.goto("/en");
  6   |     await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  7   |     await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  8   |     await page.goto("/ar");
  9   |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  10  |   });
  11  | 
  12  |   test("unknown slugs return 404", async ({ request }) => {
  13  |     expect((await request.get("/en/products/does-not-exist")).status()).toBe(404);
  14  |     expect((await request.get("/en/not-a-category")).status()).toBe(404);
  15  |   });
  16  | 
  17  |   test("size and colour selection gate add-to-bag, then checkout creates a test order", async ({ page }) => {
  18  |     await page.goto("/en/shop");
  19  |     await page.locator('a[href^="/en/products/"]').first().click();
  20  |     await expect(page).toHaveURL(/\/en\/products\//);
  21  |     // The in-flow button (the phone sticky bar duplicates it later in the DOM).
  22  |     const addToBag = page.getByRole("button", { name: "Add to bag", exact: true }).first();
  23  |     await addToBag.click();
  24  |     await expect(page.getByText("Please select a size").first()).toBeVisible();
  25  |     // Close the phone size sheet if it opened, then pick the first size still in stock.
  26  |     const sheet = page.getByRole("dialog", { name: "Size" });
  27  |     if (await sheet.isVisible()) await sheet.getByRole("button", { name: "Close" }).click();
  28  |     await page.getByRole("radiogroup", { name: "Size" }).first().locator("button:not([disabled])").first().click();
  29  |     await addToBag.click();
  30  |     await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
  31  |     await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
  32  |     await expect(page).toHaveURL(/\/en\/checkout/);
  33  | 
  34  |     await page.locator("#co-email").fill("test@example.com");
  35  |     await page.locator("#co-fullName").fill("Test Customer");
  36  |     await page.locator("#co-phone").fill("55555555");
  37  |     await page.locator("#co-area").fill("West Bay");
  38  |     await page.locator("#co-street").fill("Street 1");
  39  |     await page.locator("#co-building").fill("Tower 2");
  40  |     await page.locator("#co-giftNote").fill("With love");
  41  |     // Regression: choosing a delivery/payment option after typing must not reset typed fields.
  42  |     const radios = page.getByRole("radio");
  43  |     const n = await radios.count();
  44  |     for (let i = 0; i < n; i++) if (await radios.nth(i).isEnabled()) { await radios.nth(i).check(); }
  45  |     await expect(page.locator("#co-fullName")).toHaveValue("Test Customer");
  46  | 
  47  |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  48  |     await page.waitForTimeout(600);
  49  |     await page.locator("button[type=submit]:visible").first().click();
  50  |     await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
  51  |     await expect(page.getByText(/LE-[A-Z2-9]{6}/)).toBeVisible();
  52  |     await expect(page.getByText("With love")).toBeVisible();
  53  |   });
  54  | 
  55  |   test("phone shell: one header, sticky buy bar opens the size sheet, filter sheet, checkout summary and sticky place-order", async ({ page, isMobile }) => {
  56  |     test.skip(!isMobile, "phone-only shell");
  57  |     await page.goto("/en/products/elodie-dress");
  58  |     // No tab bar: the header is the only chrome.
  59  |     await expect(page.getByRole("navigation", { name: "Menu" })).toHaveCount(0);
  60  |     await expect(page.getByRole("banner").getByRole("button", { name: "Bag" })).toBeVisible();
  61  |     // Scroll past the purchase panel: the single sticky bar appears; without a size it opens the sheet.
  62  |     await page.evaluate(() => window.scrollTo(0, 3200));
  63  |     await page.waitForTimeout(400);
> 64  |     await page.getByTestId("sticky-add").click();
      |                                          ^ Error: locator.click: Test timeout of 60000ms exceeded.
  65  |     const sheet = page.getByRole("dialog", { name: "Size" });
  66  |     await expect(sheet).toBeVisible();
  67  |     await sheet.getByRole("radiogroup", { name: "Size" }).locator("button:not([disabled])").first().click();
  68  |     await sheet.getByRole("button", { name: "Add to bag" }).click();
  69  |     await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
  70  |     await page.getByRole("dialog", { name: /bag/i }).getByRole("button", { name: "Close" }).first().click();
  71  |     // Filters open as a bottom sheet with one apply button and leave a removable applied filter.
  72  |     await page.goto("/en/shop");
  73  |     await page.getByRole("button", { name: /filters/i }).click();
  74  |     await page.getByRole("dialog", { name: "Filters" }).getByRole("button", { name: "M", exact: true }).click();
  75  |     await page.getByRole("button", { name: /show .* dresses/i }).click();
  76  |     await expect(page.getByRole("button", { name: /Size M/ })).toBeVisible();
  77  |     // Checkout: collapsed summary toggles; the sticky place-order bar submits the form.
  78  |     await page.goto("/en/checkout");
  79  |     await page.getByRole("button", { name: /order summary/i }).click();
  80  |     await expect(page.locator("#checkout-summary")).toBeVisible();
  81  |     await page.locator("#co-email").fill("phone@example.com");
  82  |     await page.locator("#co-phone").fill("55555555");
  83  |     await page.locator("#co-fullName").fill("Phone Customer");
  84  |     await page.locator("#co-area").fill("The Pearl");
  85  |     await page.locator("#co-street").fill("Street 9");
  86  |     await page.locator("#co-building").fill("Villa 3");
  87  |     // Leaving the last field (tap outside) brings the sticky bar back.
  88  |     await page.evaluate(() => { (document.activeElement as HTMLElement | null)?.blur(); window.scrollTo(0, 600); });
  89  |     await page.waitForTimeout(600);
  90  |     await page.locator("button[type=submit]:visible").last().click();
  91  |     await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
  92  |   });
  93  | 
  94  |   test("arabic product page shows Latin-digit prices and RTL layout", async ({ page }) => {
  95  |     await page.goto("/ar/shop");
  96  |     await page.locator('a[href^="/ar/products/"]').first().click();
  97  |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  98  |     await expect(page.getByText(/\d+\s*ر\.ق/).first()).toBeVisible();
  99  |   });
  100 | });
  101 | 
```