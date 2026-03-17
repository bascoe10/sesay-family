import { test, expect } from "@playwright/test";

test.describe("Timeline", () => {
  test("timeline milestones render", async ({ page }) => {
    await page.goto("/timeline");
    await expect(page.locator("text=Sierra Leone")).toBeVisible();
    await expect(page.locator("text=The story continues")).toBeVisible();
  });

  test("milestones have year labels", async ({ page }) => {
    await page.goto("/timeline");
    await expect(page.locator("text=1990s")).toBeVisible();
    await expect(page.locator("text=2020s")).toBeVisible();
  });
});
