import { Router } from "express";
import { AppError, endpoint, success } from "@/shared/api";
import { requireUser, assertRole } from "@/shared/auth";
import { webHandler } from "@/shared/http/web-handler";
import { venueAddons } from "@/modules/addons/service";
import { listAmenities } from "@/modules/amenities/service";
import { ownerSlots } from "@/modules/pitches/service";
import { findProfile } from "@/modules/users/repository";
import {
  listManagedVenues,
  managedVenue,
  venueMissing,
} from "./venue.repository";
import { dayQuery, idSchema, venueListQuery } from "./venue.validation";
import { venueSettings } from "./settings";

export const managementPageRoutes = Router();

async function ownerPage() {
  const user = await requireUser();
  assertRole(user, "OWNER");
  const profile = await findProfile(user.id);
  if (!profile || profile.status !== "ACTIVE")
    throw new AppError(401, "UNAUTHENTICATED", "Sign in to continue.");
  return {
    user,
    profile,
    approved: profile.ownerProfile?.verificationStatus === "APPROVED",
  };
}

function parseVenueList(request: Request) {
  const { status, ...raw } = Object.fromEntries(
    new URL(request.url).searchParams,
  );
  const query = venueListQuery.safeParse({
    ...raw,
    status: status || undefined,
  });
  return query.success ? query.data : venueListQuery.parse({});
}

managementPageRoutes.get(
  "/api/admin/venue-pages",
  webHandler(
    endpoint(async (request) => {
      const user = await requireUser();
      assertRole(user, "ADMIN");
      const query = parseVenueList(request);
      return success("Venues loaded.", {
        query,
        list: await listManagedVenues(query),
      });
    }),
  ),
);

managementPageRoutes.get(
  "/api/owner/venue-pages",
  webHandler(
    endpoint(async (request) => {
      const { user, profile, approved } = await ownerPage();
      if (!approved)
        return success("Owner approval pending.", { profile, approved });
      const query = parseVenueList(request);
      return success("Venues loaded.", {
        profile,
        approved,
        query,
        list: await listManagedVenues(query, user.id),
      });
    }),
  ),
);

managementPageRoutes.get(
  "/api/owner/venue-pages/:id",
  webHandler(
    endpoint(async (request, ctx: { params: Promise<{ id: string }> }) => {
      const { user, profile, approved } = await ownerPage();
      if (!approved)
        return success("Owner approval pending.", { profile, approved });
      const id = idSchema.safeParse((await ctx.params).id);
      if (!id.success) throw venueMissing();
      const venue = await managedVenue(id.data, user.id);
      if (!venue) throw venueMissing();
      const query = new URL(request.url).searchParams;
      if (query.get("preview") === "1")
        return success("Venue loaded.", { profile, approved, venue });
      const [amenities, addons] = await Promise.all([
        listAmenities(),
        venueAddons(venue.id, user.id).catch(() => []),
      ]);
      return success("Venue loaded.", {
        profile,
        approved,
        venue,
        amenities,
        addons,
        maxImages: venueSettings().MAX_VENUE_IMAGES,
      });
    }),
  ),
);

managementPageRoutes.get(
  "/api/owner/venue-pages/:id/pitches/:pitchId",
  webHandler(
    endpoint(
      async (
        request,
        ctx: { params: Promise<{ id: string; pitchId: string }> },
      ) => {
        const { user, profile, approved } = await ownerPage();
        if (!approved)
          return success("Owner approval pending.", { profile, approved });
        const params = await ctx.params;
        const id = idSchema.safeParse(params.id);
        if (!id.success) throw venueMissing();
        const venue = await managedVenue(id.data, user.id);
        const pitch = venue?.pitches.find((item) => item.id === params.pitchId);
        if (!venue || !pitch) throw venueMissing();
        const date = dayQuery.safeParse(
          Object.fromEntries(new URL(request.url).searchParams),
        );
        const slots = await ownerSlots(
          user.id,
          pitch.id,
          date.success ? date.data.date : undefined,
        );
        return success("Pitch loaded.", {
          profile,
          approved,
          venue,
          pitch,
          ...slots,
        });
      },
    ),
  ),
);
