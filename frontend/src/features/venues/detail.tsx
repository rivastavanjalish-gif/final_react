import { Link, useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { PublicNav } from "@/features/auth/components/public-nav";
import { Breadcrumbs } from "@/shared/components/common/breadcrumbs";
import { Button } from "@/shared/components/ui/button";
import { BookingPanel } from "@/features/bookings/booking-panel";
import type {
  Availability,
  Addon,
  VenuePitch,
} from "@/features/bookings/types";
import { VenueReviews } from "./components/public-reviews";
import { VenueCard } from "./components/venue-card";
import { VenueGallery } from "./components/gallery";
import { VenueInformation } from "./components/venue-information";
import { FavoriteButton } from "./components/favorite-button";
import { requestData } from "@/shared/api/request-data";
import type {
  PublicVenue,
  ReviewListing,
  VenueCard as CardData,
} from "./types";
type VenuePageData =
  | { limited: true }
  | {
      limited: false;
      venue: PublicVenue;
      pitch?: VenuePitch;
      availability: Availability | null;
      similar: { venues: CardData[] };
      addons: Addon[];
      saved: string[];
      role?: string;
      reviews: ReviewListing;
    };
export function venueLoader({ params, request }: LoaderFunctionArgs) {
  return requestData<VenuePageData>(
    "/api/venue-pages/" +
      encodeURIComponent(params.slug ?? "") +
      new URL(request.url).search,
  );
}
export default function VenueDetail() {
  const data = useLoaderData() as VenuePageData;
  if (data.limited)
    return (
      <>
        <PublicNav />
        <main id="main-content" className="mx-auto max-w-4xl px-5 py-12">
          <h1 className="text-3xl font-bold">
            Venue access is temporarily limited
          </h1>
          <p className="mt-3 text-muted">Please try again in a few minutes.</p>
        </main>
      </>
    );
  const { venue, pitch, availability, similar, addons, saved, role, reviews } =
    data;
  const description =
    venue.description.trim().slice(0, 155) ||
    `Check pitch availability at ${venue.name} in ${venue.city}.`;
  const url = new URL("/turfs/" + venue.slug, location.origin).href;
  const picture = new URL(
    venue.images[0]?.imageUrl ?? "/logo/icon-512.png",
    url,
  ).href;
  return (
    <>
      <title>{venue.name} | PitchMate</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={venue.name} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={picture} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <PublicNav />
      <script
        type="application/ld+json"

        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            name: venue.name,
            url: new URL(`/turfs/${venue.slug}`, location.origin).href,
            address: {
              "@type": "PostalAddress",
              streetAddress: venue.address,
              addressLocality: venue.city,
              addressRegion: venue.state,
              addressCountry: "IN",
            },
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <main
        id="main-content"
        className="mx-auto max-w-[80rem] px-4 py-8 sm:px-8"
      >
        <Breadcrumbs
          items={[
            { label: "Explore turfs", href: "/turfs" },
            { label: venue.name },
          ]}
        />
        <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-[-.06em] sm:text-6xl">
              {venue.name}
            </h1>
            <p className="mt-2 text-muted">
              {[venue.locality, venue.city, venue.state]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
          <FavoriteButton
            id={venue.id}
            name={venue.name}
            role={role}
            initial={saved.includes(venue.id)}
          />
        </header>
        <VenueGallery images={venue.images} />
        <div className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(22rem,1fr)]">
          <VenueInformation venue={venue} showGallery={false} />
          {pitch && availability ? (
            <BookingPanel
              key={`${pitch.id}:${availability.date}`}
              slug={venue.slug}
              pitch={pitch}
              pitches={venue.pitches}
              initial={availability}
              addons={addons}
              role={role}
            />
          ) : (
            <aside className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="text-2xl font-extrabold">Pitch availability</h2>
              <p className="mt-2 text-muted">
                There are no active pitches to reserve.
              </p>
            </aside>
          )}
        </div>
        {similar.venues.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-2xl font-extrabold">
              More grounds in {venue.city}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {similar.venues.slice(0, 3).map((item) => (
                <VenueCard
                  key={item.id}
                  venue={item}
                  role={role}
                  saved={saved.includes(item.id)}
                />
              ))}
            </div>
            <Button asChild variant="outline" className="mt-5">
              <Link to={`/turfs?city=${encodeURIComponent(venue.city)}`}>
                Browse {venue.city}
              </Link>
            </Button>
          </section>
        )}
        <VenueReviews
          listing={reviews}
          slug={venue.slug}
          canReport={Boolean(role)}
        />
      </main>
    </>
  );
}
