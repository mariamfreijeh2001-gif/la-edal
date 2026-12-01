import { expect, test } from "@playwright/test";

test.describe("storefront smoke", () => {
  test("home renders both locales with the expected direction", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.goto("/ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("unknown slugs return 404", async ({ request }) => {
    expect((await request.get("/en/products/does-not-exist")).status()).toBe(404);
    expect((await request.get("/en/not-a-category")).status()).toBe(404);
  });

  test("size and colour selection gate add-to-bag, then checkout creates a test order", async ({ page }) => {
    await page.goto("/en/shop");
    await page.locator('a[href^="/en/products/"]').first().click();
    await expect(page).toHaveURL(/\/en\/products\//);
    // The in-flow button (the phone sticky bar duplicates it later in the DOM).
    const addToBag = page.getByRole("button", { name: "Add to bag", exact: true }).first();
    await addToBag.click();
    await expect(page.getByText("Please select a size").first()).toBeVisible();
    // Close the phone size sheet if it opened, then pick the first size still in stock.
    const sheet = page.getByRole("dialog", { name: "Size" });
    if (await sheet.isVisible()) await sheet.getByRole("button", { name: "Close" }).click();
    await page.getByRole("radiogroup", { name: "Size" }).first().locator("button:not([disabled])").first().click();
    await addToBag.click();
    await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
    await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
    await expect(page).toHaveURL(/\/en\/checkout/);

    await page.locator("#co-email").fill("test@example.com");
    await page.locator("#co-fullName").fill("Test Customer");
    await page.locator("#co-phone").fill("55555555");
    await page.locator("#co-area").fill("West Bay");
    await page.locator("#co-street").fill("Street 1");
    await page.locator("#co-building").fill("Tower 2");
    await page.locator("#co-giftNote").fill("With love");
    // Regression: choosing a delivery/payment option after typing must not reset typed fields.
    const radios = page.getByRole("radio");
    const n = await radios.count();
    for (let i = 0; i < n; i++) if (await radios.nth(i).isEnabled()) { await radios.nth(i).check(); }
    await expect(page.locator("#co-fullName")).toHaveValue("Test Customer");

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await page.locator("button[type=submit]:visible").first().click();
    await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
    await expect(page.getByText(/LE-[A-Z2-9]{6}/)).toBeVisible();
    await expect(page.getByText("With love")).toBeVisible();
  });

  test("phone shell: one header, sticky buy bar opens the size sheet, filter sheet, checkout summary and sticky place-order", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone-only shell");
    await page.goto("/en/products/elodie-dress");
    // No tab bar: the header is the only chrome.
    await expect(page.getByRole("navigation", { name: "Menu" })).toHaveCount(0);
    await expect(page.getByRole("banner").getByRole("button", { name: "Bag" })).toBeVisible();
    // Scroll past the purchase panel: the single sticky bar appears; without a size it opens the sheet.
    await page.evaluate(() => window.scrollTo(0, 3200));
    await page.waitForTimeout(400);
    await page.getByRole("button", { name: "Add to bag", exact: true }).last().click();
    const sheet = page.getByRole("dialog", { name: "Size" });
    await expect(sheet).toBeVisible();
    await sheet.getByRole("radiogroup", { name: "Size" }).locator("button:not([disabled])").first().click();
    await sheet.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
    await page.getByRole("dialog", { name: /bag/i }).getByRole("button", { name: "Close" }).first().click();
    // Filters open as a bottom sheet with one apply button and leave a removable applied filter.
    await page.goto("/en/shop");
    await page.getByRole("button", { name: /filters/i }).click();
    await page.getByRole("dialog", { name: "Filters" }).getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: /show .* dresses/i }).click();
    await expect(page.getByRole("button", { name: /Size M/ })).toBeVisible();
    // Checkout: collapsed summary toggles; the sticky place-order bar submits the form.
    await page.goto("/en/checkout");
    await page.getByRole("button", { name: /order summary/i }).click();
    await expect(page.locator("#checkout-summary")).toBeVisible();
    await page.locator("#co-email").fill("phone@example.com");
    await page.locator("#co-phone").fill("55555555");
    await page.locator("#co-fullName").fill("Phone Customer");
    await page.locator("#co-area").fill("The Pearl");
    await page.locator("#co-street").fill("Street 9");
    await page.locator("#co-building").fill("Villa 3");
    // Leaving the last field (tap outside) brings the sticky bar back.
    await page.evaluate(() => { (document.activeElement as HTMLElement | null)?.blur(); window.scrollTo(0, 600); });
    await page.waitForTimeout(600);
    await page.locator("button[type=submit]:visible").last().click();
    await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
  });

  test("arabic product page shows Latin-digit prices and RTL layout", async ({ page }) => {
    await page.goto("/ar/shop");
    await page.locator('a[href^="/ar/products/"]').first().click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByText(/\d+\s*ر\.ق/).first()).toBeVisible();
  });
});
