const { chromium } = require("../../../frontend/node_modules/@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
(async () => {
  const browser = await chromium.launch();
  try {
    const pages = [
      { route: "/", name: "home", heading: "Your Game." },
      {
        route: "/turfs/demo-ludhiana-boundary",
        name: "turfs-slug",
        heading: "Verified reviews",
      },
    ];
    for (const { route, name, heading } of pages)
      for (const width of [390, 768, 1280]) {
        if (process.env.BASELINE_PAGE && name !== process.env.BASELINE_PAGE)
          continue;
        const file = path.resolve(
          __dirname,
          "../../../frontend/tests/baseline",
          `public-${name}-settled-${width}.png`,
        );
        if (fs.existsSync(file)) throw Error("Original state already captured");
        const page = await browser.newPage({
          viewport: { width, height: width === 390 ? 844 : 900 },
          timezoneId: "Asia/Kolkata",
          colorScheme: "light",
        });
        await page.route("**/*", (route) =>
          new URL(route.request().url()).origin === "http://localhost:3180"
            ? route.continue()
            : route.abort(),
        );
        await page.goto("http://localhost:3180" + route);
        if (name !== "home")
          await page
            .getByRole("heading", { name: heading, exact: true })
            .waitFor();
        await page
          .getByRole("link", { name: "View details" })
          .first()
          .waitFor();
        if (name === "home")
          await page
            .getByRole("option", { name: "Ludhiana" })
            .waitFor({ state: "attached" });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: file,
          fullPage: true,
          animations: "disabled",
        });
        await page.close();
      }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
