import { useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import { pageNumber } from "./loader";
import type { VenueCard as CardData } from "@/features/venues/types";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Dashboard } from "@/features/dashboard/dashboard";
import { EmptyState } from "@/shared/components/common/states";
import { Button } from "@/shared/components/ui/button";
import { VenueCard } from "@/features/venues/components/venue-card";
import { Pagination } from "@/features/venues/components/pagination";

export async function favoritesLoader({ request }: LoaderFunctionArgs) {
  const page = pageNumber(request);
  return {
    ...(await requestData<{
      venues: CardData[];
      pagination: { pages: number };
    }>("/api/favorites?page=" + page)),
    page,
  };
}
export default function FavoritesPage() {
  const { venues, pagination, page } = useLoaderData() as Awaited<
    ReturnType<typeof favoritesLoader>
  >;
  return (
    <>
      <title>Favorites | PitchMate</title>
      <Dashboard
        role="CUSTOMER"
        section="favorites"
        pageDescription="Return to saved venues and check their latest availability."
        content={
          <div className="grid gap-5">
            {venues.length ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {venues.map((venue) => (
                  <VenueCard
                    key={venue.id}
                    venue={venue}
                    role="CUSTOMER"
                    saved
                    favoritesPage
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No saved venues"
                description="Save a ground while exploring to find it here again."
                icon={Heart}
              />
            )}
            <Pagination
              href="/dashboard/favorites"
              params=""
              page={page}
              pages={pagination.pages}
            />
            <div>
              <Button asChild variant="outline">
                <Link to="/turfs">Explore turfs</Link>
              </Button>
            </div>
          </div>
        }
      />
    </>
  );
}
