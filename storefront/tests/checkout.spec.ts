import { expect, test } from "@playwright/test";

const apiUrl = process.env.CARTON_TEST_MEDUSA_URL ?? "http://localhost:9000";

for (const method of ["Cash on delivery", "Bank transfer"] as const) {
  test(`places a home delivery order with ${method}`, async ({ page, request }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Good things come in cartons." })).toBeVisible();
    await page.getByRole("link", { name: "Shop packaging" }).click();
    await page.getByRole("searchbox", { name: "Search packaging" }).fill("Kraft Mailer");
    await page.getByRole("button", { name: "Search" }).click();
    await page.getByRole("link", { name: /Kraft Mailer Box/ }).click();
    await page.getByRole("combobox", { name: "Option", exact: true }).selectOption({ label: "250 × 180 × 65 mm · €3.20" });
    await page.getByRole("button", { name: "Add to cart" }).click();
    await expect(page.getByRole("heading", { name: "Your cart" })).toBeVisible();
    await expect(page.getByText("250 × 180 × 65 mm", { exact: true })).toBeVisible();
    await expect(page.getByText("NaN")).toHaveCount(0);

    const quantity = page.getByRole("spinbutton", { name: /Quantity for Kraft Mailer/ });
    await quantity.fill("3");
    await page.getByRole("button", { name: "Update" }).click();
    await expect(quantity).toHaveValue("3");
    await page.getByRole("link", { name: "Proceed to checkout" }).click();

    const email = `carton-test-${Date.now()}@example.com`;
    await page.getByLabel("Email", { exact: true }).fill(email);
    await page.getByLabel("First name").fill("Test");
    await page.getByLabel("Last name").fill("Customer");
    await page.getByLabel("Street address").fill("10 Test Street");
    await page.getByLabel("City").fill("Berlin");
    await page.getByLabel("Postal code").fill("10115");
    await page.getByRole("button", { name: "Continue to delivery" }).click();

    await expect(page.getByRole("radio", { name: /Home delivery/ })).toBeChecked();
    await page.getByRole("button", { name: "Continue to payment" }).click();
    await expect(page.getByText(email)).toBeVisible();
    await expect(page.getByText("NaN")).toHaveCount(0);
    await page.getByRole("radio", { name: new RegExp(method) }).check();
    await page.getByRole("checkbox", { name: /I accept the terms/ }).check();
    await page.getByRole("button", { name: "Place order with obligation to pay" }).click();

    await expect(page.getByRole("heading", { name: "Order placed" })).toBeVisible();
    await expect(page.getByRole("heading", { name: method })).toBeVisible();
    const number = await page.locator(".receipt .eyebrow").innerText();
    const displayId = Number(number.match(/#(\d+)/)?.[1]);
    expect(displayId).toBeGreaterThan(0);
    if (method === "Bank transfer") await expect(page.getByText(`CARTON-${displayId}`)).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: "Order placed" })).toBeVisible();

    if (process.env.CARTON_TEST_ADMIN_PASSWORD) {
      const login = await request.post(`${apiUrl}/auth/user/emailpass`, {
        data: { email: "admin@carton.example", password: process.env.CARTON_TEST_ADMIN_PASSWORD },
      });
      expect(login.ok()).toBeTruthy();
      const { token } = await login.json();
      const orders = await request.get(`${apiUrl}/admin/orders`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { q: email, fields: "id,display_id,email,metadata,payment_status,*items,*shipping_methods" },
      });
      expect(orders.ok()).toBeTruthy();
      const data = await orders.json();
      const order = data.orders.find((candidate: { display_id: number }) => candidate.display_id === displayId);
      expect(order).toBeDefined();
      expect(order.email).toBe(email);
      expect(order.metadata.carton_payment_method).toBe(method === "Cash on delivery" ? "cod" : "bank_transfer");
      expect(order.payment_status).toBe("authorized");
      expect(order.items[0].quantity).toBe(3);
      expect(order.shipping_methods[0].name).toBe("Home delivery");
    }

    await page.goto("/cart");
    await expect(page.getByText("Your cart is empty.")).toBeVisible();
  });
}

test("removes a line and sends empty checkout back to the cart", async ({ page }) => {
  await page.goto("/products/shipping-box");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("button", { name: /Remove Corrugated Shipping Box/ }).click();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
  await page.goto("/checkout/review");
  await expect(page).toHaveURL(/\/cart$/);
});

test("mobile navigation, policy routes and unavailable product", async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Cart", exact: true })).toBeVisible();
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
  for (const route of ["/terms", "/privacy", "/cookies", "/returns", "/legal-notice", "/accessibility", "/delivery", "/contact", "/faq", "/about"]) {
    expect((await request.get(route)).status(), route).toBe(200);
  }
  expect((await request.get("/products/unknown-product")).status()).toBe(404);
});
