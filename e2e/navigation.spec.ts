import { test, expect } from "@playwright/test";

test.describe("Public Navigation", () => {
  test("home page loads", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Sesay");
  });

  test("about page loads", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("h1")).toContainText("Sesay Family");
  });

  test("tree page loads", async ({ page }) => {
    await page.goto("/tree");
    await expect(page.locator("h1")).toContainText("Roots");
  });

  test("timeline page loads", async ({ page }) => {
    await page.goto("/timeline");
    await expect(page.locator("h1")).toContainText("Journey");
  });

  test("memorials page loads", async ({ page }) => {
    await page.goto("/memorials");
    await expect(page.locator("h1")).toContainText("Memorials");
  });

  test("navbar links work", async ({ page }) => {
    await page.goto("/");
    await page.click('a[href="/about"]');
    await expect(page).toHaveURL("/about");
    await page.click('a[href="/tree"]');
    await expect(page).toHaveURL("/tree");
  });

  test("404 page shows for unknown routes", async ({ page }) => {
    await page.goto("/nonexistent");
    await expect(page.locator("h1")).toContainText("404");
  });
});
