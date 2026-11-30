import type { VenuePitch } from "@/features/bookings/types";
export type VenueCard = {
  id: string;
  slug: string;
  name: string;
  locality: string;
  city: string;
  pitchType: string;
  distanceKm: number | null;
  startingPrice: number;
  amenities: { amenity: { name: string } }[];
  images: { imageUrl: string; altText: string }[];
};

export type PublicVenue = {
  id: string;
  slug: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  country: string;
  locality: string;
  postalCode: string;
  latitude: number | null;
  longitude: number | null;
  contactPhone: string;
  contactEmail: string;
  images: { id: string; imageUrl: string; altText: string }[];
  amenities: { amenity: { slug: string; name: string } }[];
  pitches: VenuePitch[];
};
export type ReviewListing = {
  total: number;
  average: number | null;
  distribution: { rating: number; _count: number }[];
  reviews: {
    id: string;
    rating: number;
    comment: string | null;
    ownerResponse: string | null;
  }[];
};
