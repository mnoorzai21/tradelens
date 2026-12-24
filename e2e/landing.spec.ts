import { expect, test } from "@playwright/test";

test("the landing page explains the app and offers the demo", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/TradeLens/);
  await expect(page.getByRole("heading", { level: 1, name: "TradeLens" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Try the demo" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
});

test("uses the custom TradeLens icon instead of the Next.js default", async ({ page, request }) => {
  await page.goto("/");

  const href = await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute("href");
  expect(href).toContain("/icon.svg");

  const response = await request.get(href!);
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain("#10b981");
});