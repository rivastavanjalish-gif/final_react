import { getPrisma } from "@/shared/prisma";
import {
  publicPresentationSelect,
  publicPitchSelect,
  publicVenueWhere,
} from "./venue.types";

// A fresh visibility check supplies the key. An edit or publication transition
// changes the revision, so a stale cache entry cannot make a hidden venue public.
const presentation = (id: string, revision: string) =>
    getPrisma().venue.findFirst({
      where: { id, updatedAt: new Date(revision), ...publicVenueWhere },
      select: publicPresentationSelect,
    });

export async function publicVenueView(slug: string) {
  const database = getPrisma();
  const venue = await database.venue.findFirst({
    where: { ...publicVenueWhere, slug },
    select: { id: true, updatedAt: true },
  });
  if (!venue) return null;
  const details = await presentation(venue.id, venue.updatedAt.toISOString());
  if (!details) return null;
  const pitches = await database.pitch.findMany({
    where: { venueId: venue.id, isActive: true },
    select: publicPitchSelect,
    orderBy: [{ basePrice: "asc" }, { id: "asc" }],
  });
  return { ...details, pitches };
}
