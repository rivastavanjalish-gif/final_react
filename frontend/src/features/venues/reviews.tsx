import {
  Link,
  useLoaderData,
  useRouteLoaderData,
  type LoaderFunctionArgs,
} from "react-router-dom";
import { PublicNav } from "@/features/auth/components/public-nav";
import { VenueReviews } from "./components/public-reviews";
import { requestData } from "@/shared/api/request-data";
import type { ReviewListing } from "./types";
export async function reviewsLoader({ params, request }: LoaderFunctionArgs) {
  const n = Number(new URL(request.url).searchParams.get("page") ?? 1);
  const page = Number.isInteger(n) && n >= 1 && n <= 1000 ? n : 1;
  const slug = params.slug ?? "";
  return {
    slug,
    page,
    listing: await requestData<ReviewListing>(
      `/api/venues/${encodeURIComponent(slug)}/reviews?page=${page}`,
    ),
  };
}
export default function ReviewsPage() {
  const { slug, page, listing } = useLoaderData() as Awaited<
    ReturnType<typeof reviewsLoader>
  >;
  const actor = useRouteLoaderData("public");
  return (
    <>
      <title>Verified venue reviews | PitchMate</title>
      <PublicNav />
      <main id="main-content" className="mx-auto max-w-3xl px-5 py-8">
        <Link className="text-sm font-bold underline" to={`/turfs/${slug}`}>
          Venue details
        </Link>
        <VenueReviews
          slug={slug}
          page={page}
          listing={listing}
          canReport={Boolean(actor)}
          standalone
        />
      </main>
    </>
  );
}
