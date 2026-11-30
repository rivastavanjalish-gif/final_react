const { chromium } = require("../../../frontend/node_modules/@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const routes = require("./routes.json");
const origin = "http://localhost:3180";
async function run() {
  const output = process.env.BASELINE_OUTPUT_DIR;
  if (!output || fs.readdirSync(output).length)
    throw Error("Choose an empty output directory for a new capture.");
  const browser = await chromium.launch();
  const supplement = Boolean(process.env.BASELINE_BOOKING_ONLY);
  const results = supplement
    ? require("./results.json").filter((r) => !r.route.includes("[bookingId]"))
    : [];
  try {
    for (const [role, email] of Object.entries({
      public: null,
      customer: "player",
      owner: "owner-ludhiana",
      admin: "admin",
    })) {
      if (supplement && role !== "customer") continue;
      const context = await browser.newContext({
        baseURL: origin,
        viewport: { width: 1280, height: 900 },
        timezoneId: "Asia/Kolkata",
        colorScheme: "light",
      });
      const page = await context.newPage();
      await page.route("**/*", (r) =>
        new URL(r.request().url()).origin === origin ? r.continue() : r.abort(),
      );
      if (email) {
        await page.goto("/login");
        await page
          .getByLabel("Email address")
          .fill(email + "@demo.pitchmate.test");
        await page
          .getByLabel("Password", { exact: true })
          .fill(process.env.BASELINE_PASSWORD);
        await page.getByRole("button", { name: "Log in", exact: true }).click();
        await page.waitForURL((u) => u.pathname != "/login");
      }
      for (const route of routes) {
        const area = route.startsWith("/admin/")
          ? "admin"
          : route.startsWith("/owner/")
            ? "owner"
            : /^\/(account|bookings|checkout|dashboard)/.test(route)
              ? "customer"
              : "public";
        if (area !== role || (supplement && !route.includes("[bookingId]")))
          continue;
        const url = route
          .replace("[bookingId]", process.env.BASELINE_BOOKING || "[bookingId]")
          .replace("[slug]", process.env.BASELINE_SLUG)
          .replace("[id]", process.env.BASELINE_VENUE)
          .replace("[pitchId]", process.env.BASELINE_PITCH);
        if (url.includes("[")) {
          results.push({ route, status: "missing fixture" });
          continue;
        }
        for (const width of [390, 768, 1280]) {
          await page.setViewportSize({
            width,
            height: width === 390 ? 844 : 900,
          });
          try {
            const response = await page.goto(url);
            await page.evaluate(() => document.fonts.ready);
            if (
              response.status() !== 200 ||
              new URL(page.url()).pathname !== url
            )
              throw Error(
                "HTTP " +
                  response.status() +
                  " " +
                  new URL(page.url()).pathname,
              );
            const file =
              role +
              "-" +
              (url === "/"
                ? "home"
                : route
                    .slice(1)
                    .replaceAll("/", "_")
                    .replace(/[\[\]]/g, "")) +
              "-" +
              width +
              ".png";
            await page.screenshot({
              path: path.join(output, file),
              animations: "disabled",
              fullPage: true,
            });
            results.push({ route, width, file });
          } catch (e) {
            results.push({ route, width, error: e.message });
          }
          fs.writeFileSync(
            path.join(output, "results.json"),
            JSON.stringify(results, null, 2),
          );
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
