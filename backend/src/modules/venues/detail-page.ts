import { Router } from "express";
import { webHandler } from "@/shared/http/web-handler";
import { AppError, endpoint, success } from "@/shared/api";
import { currentUser } from "@/shared/auth";
import { venueAddons } from "@/modules/addons/service";
import { pitchAvailability } from "@/modules/availability/service";
import { savedVenueIds } from "@/modules/favorites/service";
import { publicReviews } from "@/modules/reviews/service";
import { discoverVenues, venueMissing } from "./venue.repository";
import { publicVenueView } from "./public-view";
import { discoveryQuery, dayQuery, publicSlug } from "./venue.validation";
import { throttleDiscovery } from "./http";

export const venuePageRoutes = Router();
venuePageRoutes.get(
  "/api/venue-pages/:slug",
  webHandler(
    endpoint(
      async (request, { params }: { params: Promise<{ slug: string }> }) => {
        const { slug } = await params;
        if (!publicSlug.safeParse(slug).success) throw venueMissing();
        try {
          await throttleDiscovery(request.headers);
        } catch (error) {
          if (!(error instanceof AppError) || error.status !== 429) throw error;
          return success("Venue access is temporarily limited.", {
            limited: true,
          });
        }
        const [venue, user] = await Promise.all([
          publicVenueView(slug),
          currentUser(),
        ]);
        if (!venue) throw venueMissing();
        const query = Object.fromEntries(new URL(request.url).searchParams);
        const pitch =
          venue.pitches.find(({ id }) => id === query.pitch) ??
          venue.pitches[0];
        const date = dayQuery.safeParse({ date: query.date || undefined });
        const [availability, similar, addons] = await Promise.all([
          pitch
            ? pitchAvailability(
                pitch.id,
                date.success ? date.data.date : undefined,
                true,
              ).catch((error) => {
                if (error instanceof AppError && error.status === 404)
                  return null;
                throw error;
              })
            : null,
          discoverVenues(
            discoveryQuery.parse({ city: venue.city, sort: "recent" }),
            venue.id,
          ),
          venueAddons(venue.id).catch((error) => {
            if (error instanceof AppError && error.status === 404) return [];
            throw error;
          }),
        ]);
        const saved =
          user?.role === "CUSTOMER"
            ? await savedVenueIds(user.id, [
                venue.id,
                ...similar.venues.slice(0, 3).map((item) => item.id),
              ])
            : [];
        return success("Venue loaded.", {
          limited: false,
          venue,
          pitch,
          availability,
          similar,
          addons,
          saved,
          role: user?.role,
          reviews: await publicReviews(slug, 1),
        });
      },
    ),
  ),
);
