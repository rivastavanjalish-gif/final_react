import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { List, Map } from "lucide-react";
import { PublicNav } from "@/features/auth/components/public-nav";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/common/states";
import { DiscoveryControls } from "./components/search-controls";
import { VenueCard } from "./components/venue-card";
import { VenueMap } from "./components/venue-map";
import { Pagination } from "./components/pagination";

import type { VenueCard as CardData } from "./types";
import type { DiscoveryQuery } from "./filter-types";
import { requestData } from "@/shared/api/request-data";
type Discovery = {
  limited: boolean;
  error: string | null;
  params: string;
  filters: DiscoveryQuery;
  results: {
    venues: (CardData & {
      latitude: number | null;
      longitude: number | null;
    })[];
    pagination: { pages: number; total: number };
  };
  cities: { city: string; count: number }[];
  amenities: { name: string; slug: string }[];
  role?: string;
  saved: string[];
};
export function discoveryLoader({ request }: LoaderFunctionArgs) {
  return requestData<Discovery>("/api/discovery" + new URL(request.url).search);
}
export default function TurfSearch() {
  const {
    limited,
    filters,
    results,
    cities,
    amenities,
    role,
    saved,
    error,
    params: encoded,
  } = useLoaderData() as Discovery;
  const params = new URLSearchParams(encoded);
  const mapView = params.get("view") === "map";
  const alternate = new URLSearchParams(params);
  if (mapView) alternate.delete("view");
  else alternate.set("view", "map");
  const mapPoints = results.venues.flatMap(
    ({ latitude, longitude, name, slug }) =>
      latitude === null || longitude === null
        ? []
        : [{ latitude, longitude, name, href: `/turfs/${slug}` }],
  );
  const active = [
    filters.city,
    filters.locality,
    filters.pitchType?.replaceAll("_", " "),
    filters.date,
    ...filters.amenities,
  ].filter(Boolean);

  return (
    <>
      <title>Explore cricket turfs | PitchMate</title>
      <meta
        name="description"
        content="Explore published cricket venues and check live pitch availability."
      />
      <link rel="canonical" href={new URL("/turfs", location.origin).href} />
      <meta
        property="og:url"
        content={new URL("/turfs", location.origin).href}
      />
      <PublicNav />
      <main
        id="main-content"
        className="mx-auto max-w-[83rem] px-4 py-8 sm:px-8 sm:py-12"
      >
        <header className="mb-7">
          <h1 className="text-4xl font-extrabold tracking-[-.06em] sm:text-6xl">
            Explore cricket turfs
          </h1>
          <p className="mt-3 text-muted">
            Compare pitches, check schedules and save your favorite grounds.
          </p>
        </header>
        {error && (
          <p
            role="alert"
            className="mb-4 rounded-xl border border-border bg-surface p-3 text-sm text-destructive"
          >
            {error} Showing unfiltered results.
          </p>
        )}
        {limited ? (
          <EmptyState
            title="Search is temporarily limited"
            description="Please try again in a few minutes."
          />
        ) : (
          <DiscoveryControls
            key={params.toString().replace(/(^|&)q=[^&]*/g, "")}
            params={params.toString()}
            filters={filters}
            cities={cities}
            amenities={amenities}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-bold">
                {results.pagination.total}{" "}
                {results.pagination.total === 1 ? "venue" : "venues"}
              </p>
              <div className="flex flex-wrap gap-2">
                {active.length > 0 && (
                  <Button asChild variant="ghost">
                    <Link to="/turfs">Clear filters</Link>
                  </Button>
                )}
                <Button variant="outline" asChild>
                  <Link to={`/turfs?${alternate}`}>
                    {mapView ? (
                      <List size={17} aria-hidden />
                    ) : (
                      <Map size={17} aria-hidden />
                    )}
                    {mapView ? "List view" : "Map view"}
                  </Link>
                </Button>
              </div>
            </div>
            {active.length > 0 && (
              <p
                className="mb-4 flex gap-2 overflow-x-auto pb-1 text-xs text-muted sm:flex-wrap"
                aria-label="Active filters"
              >
                {active.map((filter, i) => (
                  <span
                    key={i}
                    className="shrink-0 rounded-full bg-highlight px-3 py-1 font-bold"
                  >
                    {filter}
                  </span>
                ))}
              </p>
            )}
            {mapView && mapPoints.length > 0 && (
              <div className="mb-5">
                <VenueMap points={mapPoints} />
              </div>
            )}
            {results.venues.length ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.venues.map((venue) => (
                  <VenueCard
                    key={venue.id}
                    venue={venue}
                    role={role}
                    saved={saved.includes(venue.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching venues"
                description="Try another city or clear a filter to see more grounds."
              />
            )}
            <Pagination
              href="/turfs"
              params={params.toString()}
              page={filters.page}
              pages={results.pagination.pages}
            />
          </DiscoveryControls>
        )}
      </main>
    </>
  );
}
