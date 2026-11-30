export const PitchType = [
  "BOX_CRICKET",
  "NET_PRACTICE",
  "FULL_GROUND",
  "INDOOR_CRICKET",
  "OUTDOOR_CRICKET",
] as const;
export const SurfaceType = [
  "ARTIFICIAL_TURF",
  "NATURAL_GRASS",
  "CEMENT",
  "MATTING",
  "OTHER",
] as const;
export type DiscoveryQuery = {
  capacity?: number;
  from?: string;
  until?: string;
  q: string;
  city: string;
  locality: string;
  date?: string;
  minPrice?: number;
  maxPrice?: number;
  amenities: string[];
  setting?: "indoor" | "outdoor";
  pitchType?: string;
  surfaceType?: string;
  sort:
    "relevance" | "price-asc" | "price-desc" | "recent" | "name" | "distance";
  page: number;
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
};
