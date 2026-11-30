# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storefront.spec.ts >> storefront smoke >> size and colour selection gate add-to-bag, then checkout creates a test order
- Location: tests/e2e/storefront.spec.ts:17:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "http://localhost:3000/en/shop", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#main"
    - paragraph [ref=e5]: Discover the world of LA EDEL — Timeless elegance awaits.
    - banner [ref=e6]:
      - generic [ref=e7]:
        - navigation "Main navigation" [ref=e9]:
          - link "New Arrivals" [ref=e10] [cursor=pointer]:
            - /url: /en/new-arrivals
          - button "Dresses" [ref=e12]
          - button "Collections" [ref=e16]
          - link "Our Story" [ref=e19] [cursor=pointer]:
            - /url: /en/about
        - link "LA EDEL — home" [ref=e20] [cursor=pointer]:
          - /url: /en
          - img "LA EDEL" [ref=e21]
        - generic [ref=e22]:
          - link "Switch to Arabic" [ref=e23] [cursor=pointer]:
            - /url: /ar/shop
            - text: العربية
          - generic "QAR" [ref=e24]
          - button "Search" [ref=e25]
          - link "Account" [ref=e29] [cursor=pointer]:
            - /url: /en/account
          - link "Wishlist" [ref=e33] [cursor=pointer]:
            - /url: /en/wishlist
          - button "Shopping Bag" [ref=e36]
    - main [ref=e40]:
      - generic [ref=e41]:
        - generic [ref=e43]:
          - navigation "Breadcrumb" [ref=e44]:
            - list [ref=e45]:
              - listitem [ref=e46]:
                - link "Home" [ref=e47] [cursor=pointer]:
                  - /url: /en
              - listitem [ref=e48]:
                - generic [ref=e51]: Shop All Dresses
          - generic [ref=e52]:
            - paragraph [ref=e53]: The Collection
            - heading "Shop All Dresses" [level=1] [ref=e54]
            - paragraph [ref=e55]: "Every LA EDEL dress in one place: women's dresses in Qatar, from evening gowns and occasion dresses to midi and day pieces, delivered across Qatar (areas and timings to be confirmed)."
        - generic [ref=e56]:
          - generic [ref=e57]:
            - paragraph [ref=e58]: 12 dresses
            - generic [ref=e59]:
              - button [aria-hidden]
              - generic [ref=e60]:
                - generic [ref=e61]: Sort by
                - combobox "Sort by" [ref=e62] [cursor=pointer]:
                  - option "Featured" [selected]
                  - option "Newest"
                  - 'option "Price: Low to High"'
                  - 'option "Price: High to Low"'
          - generic [ref=e63]:
            - complementary [ref=e64]:
              - generic [ref=e65]:
                - heading "Filters" [level=2] [ref=e67]
                - generic [ref=e68]:
                  - group "Category" [ref=e69]:
                    - generic [ref=e71] [cursor=pointer]:
                      - checkbox "Evening Dresses" [ref=e72]
                      - text: Evening Dresses
                    - generic [ref=e74] [cursor=pointer]:
                      - checkbox "Occasion Dresses" [ref=e75]
                      - text: Occasion Dresses
                    - generic [ref=e77] [cursor=pointer]:
                      - checkbox "Everyday Elegance" [ref=e78]
                      - text: Everyday Elegance
                  - group "Size" [ref=e80]:
                    - generic [ref=e82]:
                      - button "S" [ref=e83]
                      - button "M" [ref=e84]
                      - button "L" [ref=e85]
                  - group "Colour" [ref=e86]:
                    - generic [ref=e88] [cursor=pointer]:
                      - checkbox "Emerald Green" [ref=e89]
                      - text: Emerald Green
                    - generic [ref=e92] [cursor=pointer]:
                      - checkbox "Midnight Blue" [ref=e93]
                      - text: Midnight Blue
                    - generic [ref=e96] [cursor=pointer]:
                      - checkbox "Bordeaux" [ref=e97]
                      - text: Bordeaux
                    - generic [ref=e100] [cursor=pointer]:
                      - checkbox "Champagne" [ref=e101]
                      - text: Champagne
                    - generic [ref=e104] [cursor=pointer]:
                      - checkbox "Black" [ref=e105]
                      - text: Black
                    - generic [ref=e108] [cursor=pointer]:
                      - checkbox "Dusty Rose" [ref=e109]
                      - text: Dusty Rose
                    - generic [ref=e112] [cursor=pointer]:
                      - checkbox "Ivory" [ref=e113]
                      - text: Ivory
                    - generic [ref=e116] [cursor=pointer]:
                      - checkbox "Sand Beige" [ref=e117]
                      - text: Sand Beige
                    - generic [ref=e120] [cursor=pointer]:
                      - checkbox "Soft Gold" [ref=e121]
                      - text: Soft Gold
                    - generic [ref=e124] [cursor=pointer]:
                      - checkbox "Olive Green" [ref=e125]
                      - text: Olive Green
                    - generic [ref=e128] [cursor=pointer]:
                      - checkbox "Pearl White" [ref=e129]
                      - text: Pearl White
                    - generic [ref=e132] [cursor=pointer]:
                      - checkbox "Chocolate Brown" [ref=e133]
                      - text: Chocolate Brown
                  - group "Price" [ref=e136]:
                    - generic [ref=e138]:
                      - button "Up to QAR 150" [ref=e139]
                      - button "Up to QAR 100" [ref=e140]
            - generic [ref=e141]:
              - heading "12 dresses" [level=2] [ref=e142]
              - generic [ref=e143]:
                - article [ref=e144]:
                  - link "The Élodie Dress in Emerald Green, full-length front view (sample imagery) The Élodie Dress in Emerald Green — bodice and neckline detail New Add to wishlist Quick view The Élodie Dress Colour Emerald Green · 3 colours QAR 100" [ref=e145] [cursor=pointer]:
                    - /url: /en/products/elodie-dress
                    - generic [ref=e146]:
                      - img "The Élodie Dress in Emerald Green, full-length front view (sample imagery)" [ref=e147]
                      - img "The Élodie Dress in Emerald Green — bodice and neckline detail" [ref=e148]
                      - generic [ref=e149]: New
                      - button "Add to wishlist" [ref=e152]
                      - button "Quick view" [ref=e155]
                    - generic [ref=e156]:
                      - generic [ref=e157]:
                        - heading "The Élodie Dress" [level=3] [ref=e158]
                        - generic [ref=e159]:
                          - group "Colour" [ref=e160]:
                            - button "Emerald Green" [pressed] [ref=e161]
                            - button "Midnight Blue" [ref=e163]
                            - button "Bordeaux" [ref=e165]
                          - generic [ref=e167]: Emerald Green
                          - generic [ref=e168]: · 3 colours
                      - paragraph [ref=e169]: QAR 100
                - article [ref=e170]:
                  - link "The Amélie Dress in Champagne, full-length front view (sample imagery) The Amélie Dress in Champagne — bodice and neckline detail New Add to wishlist Quick view The Amélie Dress Colour Champagne QAR 100" [ref=e171] [cursor=pointer]:
                    - /url: /en/products/amelie-dress
                    - generic [ref=e172]:
                      - img "The Amélie Dress in Champagne, full-length front view (sample imagery)" [ref=e173]
                      - img "The Amélie Dress in Champagne — bodice and neckline detail" [ref=e174]
                      - generic [ref=e175]: New
                      - button "Add to wishlist" [ref=e178]
                      - button "Quick view" [ref=e181]
                    - generic [ref=e182]:
                      - generic [ref=e183]:
                        - heading "The Amélie Dress" [level=3] [ref=e184]
                        - generic [ref=e185]:
                          - group "Colour" [ref=e186]:
                            - button "Champagne" [pressed] [ref=e187]
                          - generic [ref=e189]: Champagne
                      - paragraph [ref=e190]: QAR 100
                - article [ref=e191]:
                  - link "The Victoria Dress in Black, full-length front view (sample imagery) The Victoria Dress in Black — bodice and neckline detail New Add to wishlist Quick view The Victoria Dress Colour Black QAR 100" [ref=e192] [cursor=pointer]:
                    - /url: /en/products/victoria-dress
                    - generic [ref=e193]:
                      - img "The Victoria Dress in Black, full-length front view (sample imagery)" [ref=e194]
                      - img "The Victoria Dress in Black — bodice and neckline detail" [ref=e195]
                      - generic [ref=e196]: New
                      - button "Add to wishlist" [ref=e199]
                      - button "Quick view" [ref=e202]
                    - generic [ref=e203]:
                      - generic [ref=e204]:
                        - heading "The Victoria Dress" [level=3] [ref=e205]
                        - generic [ref=e206]:
                          - group "Colour" [ref=e207]:
                            - button "Black" [pressed] [ref=e208]
                          - generic [ref=e210]: Black
                      - paragraph [ref=e211]: QAR 100
                - article [ref=e212]:
                  - link "The Rosalie Dress in Dusty Rose, full-length front view (sample imagery) The Rosalie Dress in Dusty Rose — bodice and neckline detail New Add to wishlist Quick view The Rosalie Dress Colour Dusty Rose QAR 100" [ref=e213] [cursor=pointer]:
                    - /url: /en/products/rosalie-dress
                    - generic [ref=e214]:
                      - img "The Rosalie Dress in Dusty Rose, full-length front view (sample imagery)" [ref=e215]
                      - img "The Rosalie Dress in Dusty Rose — bodice and neckline detail" [ref=e216]
                      - generic [ref=e217]: New
                      - button "Add to wishlist" [ref=e220]
                      - button "Quick view" [ref=e223]
                    - generic [ref=e224]:
                      - generic [ref=e225]:
                        - heading "The Rosalie Dress" [level=3] [ref=e226]
                        - generic [ref=e227]:
                          - group "Colour" [ref=e228]:
                            - button "Dusty Rose" [pressed] [ref=e229]
                          - generic [ref=e231]: Dusty Rose
                      - paragraph [ref=e232]: QAR 100
                - article [ref=e233]:
                  - link "The Celeste Dress in Midnight Blue, full-length front view (sample imagery) The Celeste Dress in Midnight Blue — bodice and neckline detail New Add to wishlist Quick view The Celeste Dress Colour Midnight Blue · 3 colours QAR 100" [ref=e234] [cursor=pointer]:
                    - /url: /en/products/celeste-dress
                    - generic [ref=e235]:
                      - img "The Celeste Dress in Midnight Blue, full-length front view (sample imagery)" [ref=e236]
                      - img "The Celeste Dress in Midnight Blue — bodice and neckline detail" [ref=e237]
                      - generic [ref=e238]: New
                      - button "Add to wishlist" [ref=e241]
                      - button "Quick view" [ref=e244]
                    - generic [ref=e245]:
                      - generic [ref=e246]:
                        - heading "The Celeste Dress" [level=3] [ref=e247]
                        - generic [ref=e248]:
                          - group "Colour" [ref=e249]:
                            - button "Midnight Blue" [pressed] [ref=e250]
                            - button "Emerald Green" [ref=e252]
                            - button "Bordeaux" [ref=e254]
                          - generic [ref=e256]: Midnight Blue
                          - generic [ref=e257]: · 3 colours
                      - paragraph [ref=e258]: QAR 100
                - article [ref=e259]:
                  - link "The Isabelle Dress in Ivory, full-length front view (sample imagery) The Isabelle Dress in Ivory — bodice and neckline detail New Add to wishlist Quick view The Isabelle Dress Colour Ivory QAR 100" [ref=e260] [cursor=pointer]:
                    - /url: /en/products/isabelle-dress
                    - generic [ref=e261]:
                      - img "The Isabelle Dress in Ivory, full-length front view (sample imagery)" [ref=e262]
                      - img "The Isabelle Dress in Ivory — bodice and neckline detail" [ref=e263]
                      - generic [ref=e264]: New
                      - button "Add to wishlist" [ref=e267]
                      - button "Quick view" [ref=e270]
                    - generic [ref=e271]:
                      - generic [ref=e272]:
                        - heading "The Isabelle Dress" [level=3] [ref=e273]
                        - generic [ref=e274]:
                          - group "Colour" [ref=e275]:
                            - button "Ivory" [pressed] [ref=e276]
                          - generic [ref=e278]: Ivory
                      - paragraph [ref=e279]: QAR 100
                - article [ref=e280]:
                  - link "The Valentina Dress in Bordeaux, full-length front view (sample imagery) The Valentina Dress in Bordeaux — bodice and neckline detail New Add to wishlist Quick view The Valentina Dress Colour Bordeaux · 3 colours QAR 100" [ref=e281] [cursor=pointer]:
                    - /url: /en/products/valentina-dress
                    - generic [ref=e282]:
                      - img "The Valentina Dress in Bordeaux, full-length front view (sample imagery)" [ref=e283]
                      - img "The Valentina Dress in Bordeaux — bodice and neckline detail" [ref=e284]
                      - generic [ref=e285]: New
                      - button "Add to wishlist" [ref=e288]
                      - button "Quick view" [ref=e291]
                    - generic [ref=e292]:
                      - generic [ref=e293]:
                        - heading "The Valentina Dress" [level=3] [ref=e294]
                        - generic [ref=e295]:
                          - group "Colour" [ref=e296]:
                            - button "Bordeaux" [pressed] [ref=e297]
                            - button "Emerald Green" [ref=e299]
                            - button "Midnight Blue" [ref=e301]
                          - generic [ref=e303]: Bordeaux
                          - generic [ref=e304]: · 3 colours
                      - paragraph [ref=e305]: QAR 100
                - article [ref=e306]:
                  - link "The Sofia Dress in Sand Beige, full-length front view (sample imagery) The Sofia Dress in Sand Beige — bodice and neckline detail New Add to wishlist Quick view The Sofia Dress Colour Sand Beige QAR 100" [ref=e307] [cursor=pointer]:
                    - /url: /en/products/sofia-dress
                    - generic [ref=e308]:
                      - img "The Sofia Dress in Sand Beige, full-length front view (sample imagery)" [ref=e309]
                      - img "The Sofia Dress in Sand Beige — bodice and neckline detail" [ref=e310]
                      - generic [ref=e311]: New
                      - button "Add to wishlist" [ref=e314]
                      - button "Quick view" [ref=e317]
                    - generic [ref=e318]:
                      - generic [ref=e319]:
                        - heading "The Sofia Dress" [level=3] [ref=e320]
                        - generic [ref=e321]:
                          - group "Colour" [ref=e322]:
                            - button "Sand Beige" [pressed] [ref=e323]
                          - generic [ref=e325]: Sand Beige
                      - paragraph [ref=e326]: QAR 100
                - article [ref=e327]:
                  - link "The Aurora Dress in Soft Gold, full-length front view (sample imagery) The Aurora Dress in Soft Gold — bodice and neckline detail New Add to wishlist Quick view The Aurora Dress Colour Soft Gold QAR 100" [ref=e328] [cursor=pointer]:
                    - /url: /en/products/aurora-dress
                    - generic [ref=e329]:
                      - img "The Aurora Dress in Soft Gold, full-length front view (sample imagery)" [ref=e330]
                      - img "The Aurora Dress in Soft Gold — bodice and neckline detail" [ref=e331]
                      - generic [ref=e332]: New
                      - button "Add to wishlist" [ref=e335]
                      - button "Quick view" [ref=e338]
                    - generic [ref=e339]:
                      - generic [ref=e340]:
                        - heading "The Aurora Dress" [level=3] [ref=e341]
                        - generic [ref=e342]:
                          - group "Colour" [ref=e343]:
                            - button "Soft Gold" [pressed] [ref=e344]
                          - generic [ref=e346]: Soft Gold
                      - paragraph [ref=e347]: QAR 100
                - article [ref=e348]:
                  - link "The Camille Dress in Olive Green, full-length front view (sample imagery) The Camille Dress in Olive Green — bodice and neckline detail New Add to wishlist Quick view The Camille Dress Colour Olive Green QAR 100" [ref=e349] [cursor=pointer]:
                    - /url: /en/products/camille-dress
                    - generic [ref=e350]:
                      - img "The Camille Dress in Olive Green, full-length front view (sample imagery)" [ref=e351]
                      - img "The Camille Dress in Olive Green — bodice and neckline detail" [ref=e352]
                      - generic [ref=e353]: New
                      - button "Add to wishlist" [ref=e356]
                      - button "Quick view" [ref=e359]
                    - generic [ref=e360]:
                      - generic [ref=e361]:
                        - heading "The Camille Dress" [level=3] [ref=e362]
                        - generic [ref=e363]:
                          - group "Colour" [ref=e364]:
                            - button "Olive Green" [pressed] [ref=e365]
                          - generic [ref=e367]: Olive Green
                      - paragraph [ref=e368]: QAR 100
                - article [ref=e369]:
                  - link "The Florence Dress in Pearl White, full-length front view (sample imagery) The Florence Dress in Pearl White — bodice and neckline detail New Add to wishlist Quick view The Florence Dress Colour Pearl White QAR 100" [ref=e370] [cursor=pointer]:
                    - /url: /en/products/florence-dress
                    - generic [ref=e371]:
                      - img "The Florence Dress in Pearl White, full-length front view (sample imagery)" [ref=e372]
                      - img "The Florence Dress in Pearl White — bodice and neckline detail" [ref=e373]
                      - generic [ref=e374]: New
                      - button "Add to wishlist" [ref=e377]
                      - button "Quick view" [ref=e380]
                    - generic [ref=e381]:
                      - generic [ref=e382]:
                        - heading "The Florence Dress" [level=3] [ref=e383]
                        - generic [ref=e384]:
                          - group "Colour" [ref=e385]:
                            - button "Pearl White" [pressed] [ref=e386]
                          - generic [ref=e388]: Pearl White
                      - paragraph [ref=e389]: QAR 100
                - article [ref=e390]:
                  - link "The Margot Dress in Chocolate Brown, full-length front view (sample imagery) The Margot Dress in Chocolate Brown — bodice and neckline detail New Add to wishlist Quick view The Margot Dress Colour Chocolate Brown QAR 100" [ref=e391] [cursor=pointer]:
                    - /url: /en/products/margot-dress
                    - generic [ref=e392]:
                      - img "The Margot Dress in Chocolate Brown, full-length front view (sample imagery)" [ref=e393]
                      - img "The Margot Dress in Chocolate Brown — bodice and neckline detail" [ref=e394]
                      - generic [ref=e395]: New
                      - button "Add to wishlist" [ref=e398]
                      - button "Quick view" [ref=e401]
                    - generic [ref=e402]:
                      - generic [ref=e403]:
                        - heading "The Margot Dress" [level=3] [ref=e404]
                        - generic [ref=e405]:
                          - group "Colour" [ref=e406]:
                            - button "Chocolate Brown" [pressed] [ref=e407]
                          - generic [ref=e409]: Chocolate Brown
                      - paragraph [ref=e410]: QAR 100
    - contentinfo [ref=e411]:
      - generic [ref=e413]:
        - generic [ref=e414]:
          - generic [ref=e415]:
            - img "LA EDEL" [ref=e416]
            - paragraph [ref=e417]: Timeless femininity. Modern sophistication. Elegance in every detail.
          - generic [ref=e418]:
            - heading "Discover" [level=3] [ref=e419]
            - list [ref=e420]:
              - listitem [ref=e421]:
                - link "New Arrivals" [ref=e422] [cursor=pointer]:
                  - /url: /en/new-arrivals
              - listitem [ref=e423]:
                - link "Shop All" [ref=e424] [cursor=pointer]:
                  - /url: /en/shop
              - listitem [ref=e425]:
                - link "Evening Dresses" [ref=e426] [cursor=pointer]:
                  - /url: /en/evening-dresses
              - listitem [ref=e427]:
                - link "Occasion Dresses" [ref=e428] [cursor=pointer]:
                  - /url: /en/occasion-dresses
              - listitem [ref=e429]:
                - link "Everyday Elegance" [ref=e430] [cursor=pointer]:
                  - /url: /en/everyday-elegance
          - generic [ref=e431]:
            - heading "Customer Care" [level=3] [ref=e432]
            - list [ref=e433]:
              - listitem [ref=e434]:
                - link "Contact Us" [ref=e435] [cursor=pointer]:
                  - /url: /en/contact
              - listitem [ref=e436]:
                - link "Size Guide" [ref=e437] [cursor=pointer]:
                  - /url: /en/size-guide
              - listitem [ref=e438]:
                - link "Shipping and Delivery" [ref=e439] [cursor=pointer]:
                  - /url: /en/shipping
              - listitem [ref=e440]:
                - link "Returns and Exchanges" [ref=e441] [cursor=pointer]:
                  - /url: /en/returns
              - listitem [ref=e442]:
                - link "FAQs" [ref=e443] [cursor=pointer]:
                  - /url: /en/faq
          - generic [ref=e444]:
            - heading "The World of LA EDEL" [level=3] [ref=e445]
            - list [ref=e446]:
              - listitem [ref=e447]:
                - link "Our Story" [ref=e448] [cursor=pointer]:
                  - /url: /en/about
              - listitem [ref=e449]:
                - link "Signature Packaging" [ref=e450] [cursor=pointer]:
                  - /url: /en/experience
          - generic [ref=e451]:
            - heading "Legal" [level=3] [ref=e452]
            - list [ref=e453]:
              - listitem [ref=e454]:
                - link "Privacy Policy" [ref=e455] [cursor=pointer]:
                  - /url: /en/privacy
              - listitem [ref=e456]:
                - link "Terms and Conditions" [ref=e457] [cursor=pointer]:
                  - /url: /en/terms
        - generic [ref=e458]:
          - paragraph [ref=e459]: Copyright © 2026 LA EDEL. All rights reserved.
          - paragraph [ref=e460]: Demonstration storefront — sample products and test prices.
  - alert [ref=e461]
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test.describe("storefront smoke", () => {
  4  |   test("home renders both locales with the expected direction", async ({ page }) => {
  5  |     await page.goto("/en");
  6  |     await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  7  |     await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  8  |     await page.goto("/ar");
  9  |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  10 |   });
  11 | 
  12 |   test("unknown slugs return 404", async ({ request }) => {
  13 |     expect((await request.get("/en/products/does-not-exist")).status()).toBe(404);
  14 |     expect((await request.get("/en/not-a-category")).status()).toBe(404);
  15 |   });
  16 | 
  17 |   test("size and colour selection gate add-to-bag, then checkout creates a test order", async ({ page }) => {
> 18 |     await page.goto("/en/shop");
     |                ^ Error: page.goto: Test timeout of 60000ms exceeded.
  19 |     await page.locator('a[href^="/en/products/"]').first().click();
  20 |     await expect(page).toHaveURL(/\/en\/products\//);
  21 |     await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
  22 |     await expect(page.getByText("Please select a size")).toBeVisible();
  23 |     // First size still in stock for the default colour (the demo store keeps stock across test runs).
  24 |     await page.getByRole("radiogroup", { name: "Size" }).locator("button:not([disabled])").first().click();
  25 |     await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
  26 |     await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
  27 |     await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
  28 |     await expect(page).toHaveURL(/\/en\/checkout/);
  29 | 
  30 |     await page.locator("#co-email").fill("test@example.com");
  31 |     await page.locator("#co-fullName").fill("Test Customer");
  32 |     await page.locator("#co-phone").fill("55555555");
  33 |     await page.locator("#co-area").fill("West Bay");
  34 |     await page.locator("#co-street").fill("Street 1");
  35 |     await page.locator("#co-building").fill("Tower 2");
  36 |     await page.locator("#co-giftNote").fill("With love");
  37 |     // Regression: choosing a delivery/payment option after typing must not reset typed fields.
  38 |     const radios = page.getByRole("radio");
  39 |     const n = await radios.count();
  40 |     for (let i = 0; i < n; i++) if (await radios.nth(i).isEnabled()) { await radios.nth(i).check(); }
  41 |     await expect(page.locator("#co-fullName")).toHaveValue("Test Customer");
  42 | 
  43 |     await page.getByRole("button", { name: /place order/i }).click();
  44 |     await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
  45 |     await expect(page.getByText(/LE-[A-Z2-9]{6}/)).toBeVisible();
  46 |     await expect(page.getByText("With love")).toBeVisible();
  47 |   });
  48 | 
  49 |   test("arabic product page shows Latin-digit prices and RTL layout", async ({ page }) => {
  50 |     await page.goto("/ar/shop");
  51 |     await page.locator('a[href^="/ar/products/"]').first().click();
  52 |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  53 |     await expect(page.getByText(/\d+\s*ر\.ق/).first()).toBeVisible();
  54 |   });
  55 | });
  56 | 
```