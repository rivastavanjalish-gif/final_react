import { expect, test } from "@playwright/test";

for (const route of [
  "register",
  "register-owner",
  "forgot-password",
  "reset-password",
  "resend-verification",
  "verify-email",
]) {
  for (const width of [390, 768, 1280]) {
    test(`${route} at ${width}px matches the original`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.goto("/" + route);
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`public-${route}-${width}.png`, {
        fullPage: true,
        animations: "disabled",
        threshold: 0,
        maxDiffPixels: 0,
      });
    });
  }
}
