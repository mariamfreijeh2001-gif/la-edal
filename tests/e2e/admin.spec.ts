import { expect, test, type Page } from "@playwright/test";

/**
 * The administration, end to end (demo mode, or the live project with E2E_ADMIN_EMAIL/PASSWORD): sign in, a customer order moves
 * along the pipeline, stock is adjusted with a reason, a discount code is created
 * and applied at checkout. Runs after the storefront checkout test placed an order.
 */
const PASSWORD = process.env.E2E_ADMIN_PASSWORD || process.env.ADMIN_DEMO_PASSWORD || "laedel-admin";
/** With Supabase configured the login asks for an email too (E2E_ADMIN_EMAIL, an owner in the live project). */
const EMAIL = process.env.E2E_ADMIN_EMAIL || "";

/** Places one test order through the storefront, so the admin tests do not depend on the order of the spec files. */
async function placeOrder(page: Page) {
  await page.goto("/en/products/ss236");
  await page.getByRole("radiogroup", { name: "Size" }).first().locator("button:not([disabled])").first().click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
  await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
  await page.locator("#co-email").fill("admin-test@example.com");
  await page.locator("#co-fullName").fill("Admin Test");
  await page.locator("#co-phone").fill("55551234");
  await page.locator("#co-area").fill("The Pearl");
  await page.locator("#co-street").fill("Street 9");
  await page.locator("#co-building").fill("Villa 3");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: /place order/i }).first().click();
  await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
}

async function signIn(page: Page) {
  await page.goto("/admin/login");
  if (EMAIL) await page.locator("input[name=email]").fill(EMAIL);
  await page.locator("input[name=password]").fill(PASSWORD);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).toHaveURL(/\/admin$/, { timeout: 30_000 });
}

test.describe("administration", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("requires a session, and the owner sees every section", async ({ page }) => {
    await page.goto("/admin/orders");
    await expect(page).toHaveURL(/\/admin\/login/);
    await signIn(page);
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    const nav = page.getByRole("navigation");
    for (const label of ["Orders", "Inventory", "Discounts", "Reports", "Team", "Audit log"]) await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
  });

  test("an order moves from received to confirmed, with the timeline and an email attempt recorded", async ({ page }) => {
    await placeOrder(page);
    await signIn(page);
    await page.goto("/admin/orders?status=pending");
    const first = page.locator("table a[href^='/admin/orders/']").first();
    await expect(first).toBeVisible();
    await first.click();
    await page.getByLabel("Move the order to").selectOption("confirmed");
    await page.getByLabel("Internal note").fill("Confirmed by the e2e test");
    await page.getByRole("button", { name: /mark as confirmed/i }).click();
    await expect(page.getByText("Order marked as confirmed.")).toBeVisible();
    await expect(page.getByText("Confirmed by the e2e test")).toBeVisible();
    // The pipeline refuses to jump: dispatched needs a courier, and the next options exclude "pending".
    const options = await page.getByLabel("Move the order to").locator("option").allTextContents();
    expect(options.join(" ")).not.toContain("Received");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Emails" })).toBeVisible();
    await expect(page.getByText(/confirmed/i).first()).toBeVisible();
  });

  test("stock adjustments are applied with a reason and appear in the ledger", async ({ page }) => {
    await signIn(page);
    await page.goto("/admin/inventory?q=SS082");
    const form = page.locator("form").filter({ has: page.locator("input[name=delta]") }).first();
    await form.locator("input[name=delta]").fill("3");
    await form.locator("select[name=reason]").selectOption("received");
    await form.locator("input[name=note]").fill("e2e delivery");
    await form.getByRole("button", { name: "Apply" }).click();
    await expect(page.getByText(/Stock updated: \d+ in stock/)).toBeVisible();
    await page.goto("/admin/inventory/movements");
    await expect(page.getByText("e2e delivery")).toBeVisible();
  });

  test("a discount code created in the admin is applied at checkout", async ({ page }) => {
    await signIn(page);
    await page.goto("/admin/discounts");
    const form = page.locator("form").filter({ has: page.getByRole("button", { name: "Create code" }) });
    await form.locator("input[name=code]").fill("E2E10");
    await form.locator("select[name=type]").selectOption("percent");
    await form.locator("input[name=value]").fill("10");
    await form.getByRole("button", { name: "Create code" }).click();
    await expect(page.getByText("Code E2E10 saved.")).toBeVisible();

    await page.goto("/en/products/ss082");
    await page.getByRole("radiogroup", { name: "Size" }).first().locator("button:not([disabled])").first().click();
    await page.getByRole("button", { name: "Add to bag", exact: true }).first().click();
    await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
    await page.locator("#co-discount").fill("e2e10");
    await page.getByRole("button", { name: "Apply", exact: true }).click();
    await expect(page.getByText("Code E2E10 applied")).toBeVisible();
    await expect(page.getByText("Discount · E2E10")).toBeVisible();
  });
});
