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
    await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
    await expect(page.getByText("Please select a size")).toBeVisible();
    // First size still in stock for the default colour (the demo store keeps stock across test runs).
    await page.getByRole("radiogroup", { name: "Size" }).locator("button:not([disabled])").first().click();
    await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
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

    await page.getByRole("button", { name: /place order/i }).click();
    await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
    await expect(page.getByText(/LE-[A-Z2-9]{6}/)).toBeVisible();
    await expect(page.getByText("With love")).toBeVisible();
  });

  test("arabic product page shows Latin-digit prices and RTL layout", async ({ page }) => {
    await page.goto("/ar/shop");
    await page.locator('a[href^="/ar/products/"]').first().click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByText(/\d+\s*ر\.ق/).first()).toBeVisible();
  });
});
