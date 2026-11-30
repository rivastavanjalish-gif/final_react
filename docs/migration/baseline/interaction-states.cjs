const { chromium } = require("../../../frontend/node_modules/@playwright/test");
const path = require("node:path");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      baseURL: "http://localhost:3180",
      viewport: { width: 390, height: 844 },
      colorScheme: "light",
      timezoneId: "Asia/Kolkata",
    });
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === "http://localhost:3180"
        ? route.continue()
        : route.abort(),
    );
    async function capture(name) {
      const file = path.join(
        process.env.BASELINE_OUTPUT_DIR ||
          path.resolve(__dirname, "../../../frontend/tests/baseline"),
        "state-" + name + ".png",
      );
      if (fs.existsSync(file)) throw Error("Baseline exists: " + name);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: file,
        animations: "disabled",
        fullPage: true,
      });
    }
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("dialog").waitFor();
    await capture("mobile-navigation");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Switch color theme" }).click();
    await page.waitForFunction(() =>
      document.documentElement.classList.contains("dark"),
    );
    await capture("home-dark");
    await page.getByRole("button", { name: "Switch color theme" }).click();
    await page.goto("/register");
    await page.getByRole("button", { name: "Create player account" }).click();
    await page.locator("[aria-invalid=true]").first().waitFor();
    await capture("register-validation");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
