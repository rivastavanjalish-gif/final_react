import { expect, test } from "@playwright/test";

test.skip(
  process.env.PITCHMATE_VISUAL_FIXTURE !== "1",
  "Requires the isolated baseline database, original demo data and Express on port 3001.",
);
const pages = [
  ["/", "home-settled"],
  ["/turfs", "turfs"],
  ["/login", "login"],
  ["/privacy", "privacy"],
  ["/terms", "terms"],
  ["/cancellation-policy", "cancellation-policy"],
  ["/refund-policy", "refund-policy"],
  ["/contact", "contact"],
  ["/turfs/demo-ludhiana-boundary", "turfs-slug-settled"],
  ["/turfs/demo-ludhiana-boundary/reviews", "turfs_slug_reviews"],
  ["/staff/invitation", "staff_invitation"],
] as const;
for (const [route, snapshot] of pages) {
  for (const width of [390, 768, 1280]) {
    test(`${route} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
      await page.route("**/*", (r) =>
        new URL(r.request().url()).origin === "http://localhost:5181"
          ? r.continue()
          : r.abort(),
      );
      await page.goto(route);
      await expect(page.getByRole("heading").first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`public-${snapshot}-${width}.png`, {
        fullPage: true,
        animations: "disabled",
        maxDiffPixels: 0,
        threshold: 0,
      });
    });
  }
}
