import { Router } from "express";
import { getEnv } from "@/shared/env";
import { getPrisma } from "@/shared/prisma";
import { publicVenueWhere } from "@/modules/venues/venue.types";

const privatePaths = [
  "/api/",
  "/admin/",
  "/owner/",
  "/staff/",
  "/account",
  "/dashboard",
  "/bookings/",
  "/checkout/",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/resend-verification",
];
const publicPaths = [
  "/",
  "/turfs",
  "/privacy",
  "/terms",
  "/refund-policy",
  "/cancellation-policy",
  "/contact",
];
const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export const searchIndexRoutes = Router();
searchIndexRoutes.get("/robots.txt", (_req, res) => {
  const sitemap = new URL("/sitemap.xml", getEnv().APP_URL);
  const lines =
    process.env.APP_ENV === "staging"
      ? ["Disallow: /"]
      : [
          ...privatePaths.map((path) => "Disallow: " + path),
          "",
          "Sitemap: " + sitemap.href,
        ];
  res.type("text/plain").send(["User-agent: *", ...lines, ""].join("\n"));
});
searchIndexRoutes.get("/sitemap.xml", async (_req, res) => {
  const origin = getEnv().APP_URL;
  const staging = process.env.APP_ENV === "staging";
  const urls: { path: string; date?: Date }[] = staging
    ? []
    : publicPaths.map((path) => ({ path }));
  if (!staging) {
    const venues = await getPrisma().venue.findMany({
      where: { ...publicVenueWhere, pitches: { some: { isActive: true } } },
      select: { slug: true, updatedAt: true },
      orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
      take: 45000,
    });
    for (const venue of venues)
      urls.push({ path: "/turfs/" + venue.slug, date: venue.updatedAt });
  }
  res
    .type("application/xml")
    .send(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        urls
          .map(
            ({ path, date }) =>
              "<url><loc>" +
              escapeXml(new URL(path, origin).href) +
              "</loc>" +
              (date ? "<lastmod>" + date.toISOString() + "</lastmod>" : "") +
              "</url>",
          )
          .join("") +
        "</urlset>",
    );
});
