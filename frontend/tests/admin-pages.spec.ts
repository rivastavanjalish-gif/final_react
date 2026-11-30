import { expect, test } from "@playwright/test";

test.skip(
  process.env.PITCHMATE_VISUAL_FIXTURE !== "1",
  "Requires the isolated demo accounts and Express.",
);

test("admin pages load and a player cannot read admin account records", async ({
  page,
  browser,
}) => {
  const password = process.env.PITCHMATE_BASELINE_PASSWORD;
  if (!password) throw new Error("Set the disposable demo account password.");
  async function login(tab: typeof page, email: string) {
    await tab.goto("/login");
    await tab.getByLabel("Email address").fill(email);
    await tab.getByLabel("Password", { exact: true }).fill(password!);
    await tab.getByRole("button", { name: "Log in", exact: true }).click();
  }
  await login(page, "admin@demo.pitchmate.test");
  await expect(page).toHaveURL(/\/admin\/dashboard$/);
  const pages = [
    ["dashboard", "Platform overview"],
    ["users", "Users"],
    ["owners", "Turf Owners"],
    ["audit-logs", "Audit Logs"],
    ["settings", "Platform settings"],
    ["system", "System operations"],
    ["system/integrity", "Database integrity"],
  ] as const;
  for (const [path, title] of pages) {
    await page.goto("/admin/" + path);
    await expect(
      page.getByRole("heading", { name: title, exact: true, level: 1 }),
    ).toBeVisible();
  }
  const customer = await browser.newPage();
  try {
    await login(customer, "player@demo.pitchmate.test");
    await expect(customer).toHaveURL(/\/dashboard$/);
    const rejected = await customer.request.get("/api/admin/dashboard/users");
    expect(rejected.status()).toBe(403);
  } finally {
    await customer.close();
  }
});
