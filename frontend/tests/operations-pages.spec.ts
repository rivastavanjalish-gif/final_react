import { expect, test } from "@playwright/test";

test.skip(
  process.env.PITCHMATE_VISUAL_FIXTURE !== "1",
  "Requires the isolated demo database and Express.",
);

const ownerPages = {
  dashboard: "Operations overview",
  calendar: "Booking calendar",
  bookings: "Reservations",
  "check-in": "Check-in",
  analytics: "Analytics",
  customers: "Customers",
  staff: "Staff",
  policies: "Booking policies",
  payments: "Payments",
  refunds: "Refunds",
  coupons: "Coupons",
  reports: "Reports",
  reviews: "Reviews",
};

for (const area of ["owner", "admin"] as const) {
  test(`${area} operations routes open for the correct account`, async ({
    page,
    request,
  }) => {
    const password = process.env.PITCHMATE_BASELINE_PASSWORD;
    if (!password) throw new Error("Set the disposable demo password.");
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("https://tile.openstreetmap.org/**", (route) =>
      route.abort(),
    );
    const venue = await (
      await request.get("/api/venues/demo-ludhiana-boundary")
    ).json();
    const venueId = venue.data.venue.id;
    const pitch = venue.data.venue.pitches[0];

    const account = area === "admin" ? "admin" : "owner-ludhiana";
    await page.goto("/login");
    await page
      .getByLabel("Email address")
      .fill(account + "@demo.pitchmate.test");
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Log in", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${area}/dashboard$`));
    const headings =
      area === "owner"
        ? ownerPages
        : {
            bookings: "Reservations",
            payments: "Payments",
            refunds: "Refunds",
            reports: "Reports",
            coupons: "Coupons",
            reviews: "Reviews",
          };
    const venuePages: [string, string][] =
      area === "owner"
        ? [
            ["venues", "My Turfs"],
            ["venues/new", "Create venue"],
            [`venues/${venueId}`, venue.data.venue.name],
            [`venues/${venueId}/preview`, venue.data.venue.name],
            [`venues/${venueId}/pitches/${pitch.id}`, pitch.name],
          ]
        : [
            ["venues", "Turf Management"],
            [`venues/${venueId}`, venue.data.venue.name],
          ];
    for (const [path, title] of [...Object.entries(headings), ...venuePages]) {
      await test.step(`/${area}/${path}`, async () => {
        await page.goto(`/${area}/${path}`);
        await expect(
          page.getByRole("heading", { name: title, exact: true, level: 1 }),
        ).toBeVisible();
        await expect(
          page.getByText("Request failed.", { exact: true }),
        ).toHaveCount(0);
      });
    }
    expect(errors).toEqual([]);
  });
}
