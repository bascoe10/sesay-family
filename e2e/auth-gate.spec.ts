import { test, expect } from "@playwright/test";

test.describe("Auth Gate", () => {
  test("private routes show password form", async ({ page }) => {
    await page.goto("/private/gallery");
    await expect(page.locator("h2")).toContainText("Family Area");
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test("wrong password shows error", async ({ page }) => {
    await page.goto("/private/gallery");
    await page.fill('input[type="password"]', "wrongpassword");
    await page.click('button[type="submit"]');
    await expect(page.locator("text=Incorrect password")).toBeVisible();
  });

  test("session persists across navigation", async ({ page }) => {
    // Set auth in localStorage directly
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem("sesay-family-auth", "authenticated");
    });
    await page.goto("/private/gallery");
    // Should not show password form
    await expect(page.locator("h2").first()).not.toContainText("Family Area");
  });
});
