import { test, expect } from "@playwright/test";

test.describe("Family Tree", () => {
  test("compact tree shows on home page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Abass")).toBeVisible();
    await expect(page.locator("text=Adama")).toBeVisible();
    await expect(page.locator("text=Ayah")).toBeVisible();
  });

  test("full tree page has search input", async ({ page }) => {
    await page.goto("/tree");
    await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
  });

  test("view full tree link works from home", async ({ page }) => {
    await page.goto("/");
    await page.click("text=View Full Family Tree");
    await expect(page).toHaveURL("/tree");
  });
});
