import { useLoaderData, useSearchParams } from "react-router-dom";
import type { Profile } from "@/features/dashboard/loader";
import type {
  ListManagedVenuesData,
  ManagedVenueData,
  VenueReviewData,
  OwnerSlotsData,
  ListAmenitiesData,
  VenueAddonsData,
} from "@/features/workspace/contracts";
import { Dashboard } from "@/features/dashboard/dashboard";
import { ManagementList, OwnerUnverified } from "./components/management-list";
import { VenueWizard } from "./components/venue-wizard";
import { Link } from "react-router-dom";
import { VenueInformation } from "./components/venue-information";
import { Button } from "@/shared/components/ui/button";
import { PitchEditor } from "./components/pitch-editor";
import { ReviewActions } from "./components/review-actions";
import { human } from "./components/format";
import { Badge } from "@/shared/components/ui/badge";
const time = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});
type OwnerData = { profile: Profile; approved: boolean };
type VenueListData = {
  query: { q: string; status?: Parameters<typeof ManagementList>[0]["status"] };
  list: ListManagedVenuesData;
};
type OwnerListData = OwnerData & Partial<VenueListData>;
type OwnerDetailData = OwnerData & {
  venue: ManagedVenueData;
  amenities: ListAmenitiesData;
  addons: VenueAddonsData;
  maxImages: number;
};
type PitchData = OwnerDetailData &
  OwnerSlotsData & { pitch: ManagedVenueData["pitches"][number] };
function Unverified({ profile }: { profile: Profile }) {
  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      content={<OwnerUnverified />}
    />
  );
}

export function OwnerVenueList() {
  const { profile, approved, query, list } = useLoaderData() as OwnerListData;
  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      pageDescription="Manage venues, independent pitches, pricing and operating schedules."
      content={
        approved ? (
          <ManagementList
            list={list!}
            q={query?.q ?? ""}
            status={query?.status}
          />
        ) : (
          <OwnerUnverified />
        )
      }
    />
  );
}

export function AdminVenueList() {
  const { query, list } = useLoaderData() as VenueListData;
  return (
    <Dashboard
      role="ADMIN"
      section="turfs"
      pageDescription="Find venue submissions and review publication eligibility."
      content={
        <ManagementList
          list={list}
          admin
          q={query?.q ?? ""}
          status={query?.status}
        />
      }
    />
  );
}

export function NewVenue() {
  const { profile, approved } = useLoaderData() as OwnerData;
  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      pageTitle="Create venue"
      pageDescription="Save a draft and return to finish it from My Turfs."
      content={approved ? <VenueWizard step={1} /> : <OwnerUnverified />}
    />
  );
}

export function ManageVenue() {
  const data = useLoaderData() as OwnerDetailData;
  const [params] = useSearchParams();
  const { profile, approved } = data;
  if (!approved) return <Unverified profile={profile} />;
  const { venue, amenities, addons, maxImages } = data;
  const query = { step: params.get("step") ?? undefined };
  const nextStep =
    venue.status !== "DRAFT"
      ? 7
      : !venue.description || !venue.contactEmail || !venue.contactPhone
        ? 1
        : !venue.address ||
            !venue.city ||
            !venue.state ||
            !venue.postalCode ||
            venue.latitude === null
          ? 2
          : !venue.images.length
            ? 4
            : !venue.pitches.some((pitch) => pitch.isActive)
              ? 5
              : venue.pitches.some(
                    (pitch) =>
                      pitch.isActive &&
                      !pitch.hours.some((hour) => !hour.isClosed),
                  )
                ? 6
                : 7;
  const number = Number(query.step ?? nextStep);
  const step =
    Number.isInteger(number) && number >= 1 && number <= 7 ? number : 1;

  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      pageTitle={venue.name}
      pageDescription="Manage this venue and review its public listing."
      content={
        <VenueWizard
          key={step}
          venue={venue}
          step={step}
          options={amenities}
          addons={addons}
          maxImages={maxImages}
        />
      }
    />
  );
}

export function PreviewVenue() {
  const { profile, approved, venue } = useLoaderData() as OwnerDetailData;
  if (!approved) return <Unverified profile={profile} />;
  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      pageTitle={venue.name}
      pageDescription="Owner preview of venue information."
      content={
        <div className="grid gap-5">
          <div>
            <Button asChild variant="outline">
              <Link to={`/owner/venues/${venue.id}?step=7`}>
                Back to review
              </Link>
            </Button>
          </div>
          <VenueInformation
            venue={{
              ...venue,
              pitches: venue.pitches.filter((pitch) => pitch.isActive),
            }}
          />
        </div>
      }
    />
  );
}

export function ManagePitch() {
  const {
    profile,
    approved,
    venue,
    pitch,
    slots,
    date: day,
    timezone,
    now,
  } = useLoaderData() as PitchData;
  if (!approved) return <Unverified profile={profile} />;
  const id = venue.id,
    pitchId = pitch.id;
  return (
    <Dashboard
      role="OWNER"
      data={{ profile, hasVenueWorkspace: false }}
      section="turfs"
      pageTitle={pitch.name}
      pageDescription={`${venue.name} · Manage pitch information and daily availability.`}
      content={
        <div className="grid gap-5">
          <div>
            <Button asChild variant="outline">
              <Link to={`/owner/venues/${id}?step=5`}>Back to pitches</Link>
            </Button>
          </div>
          {["ARCHIVED", "SUSPENDED"].includes(venue.status) ? (
            <p className="text-muted">
              This pitch is read-only while its venue is{" "}
              {venue.status.toLowerCase()}.
            </p>
          ) : (
            <PitchEditor
              pitch={pitch}
              date={day}
              slots={slots}
              timezone={timezone}
              now={now}
              venueId={id}
              href={`/owner/venues/${id}/pitches/${pitchId}`}
            />
          )}
        </div>
      }
    />
  );
}

export function AdminVenue() {
  const { venue, audit } = useLoaderData() as VenueReviewData;
  return (
    <Dashboard
      role="ADMIN"
      section="turfs"
      pageTitle={venue.name}
      pageDescription="Review venue information, ownership and approval history."
      content={
        <div className="grid gap-7">
          <div>
            <Button asChild variant="outline">
              <Link to="/admin/venues">Back to venues</Link>
            </Button>
          </div>
          <section className="grid gap-4 rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-xl font-extrabold">Publication review</h2>
            <div className="flex flex-wrap gap-2">
              <Badge>{human(venue.status)}</Badge>
              {venue.publishedAt && <Badge tone="green">Published</Badge>}
            </div>
            <p className="break-words text-sm text-muted">
              {venue.owner.name} · {venue.owner.email} · Owner profile{" "}
              {human(venue.owner.ownerProfile?.verificationStatus ?? "PENDING")}
            </p>
            {venue.rejectionReason && (
              <p className="text-sm">
                Review feedback · {venue.rejectionReason}
              </p>
            )}
            <ReviewActions
              key={venue.status}
              id={venue.id}
              status={venue.status}
            />
          </section>
          <VenueInformation venue={venue} />
          <section>
            <h2 className="mb-3 text-2xl font-extrabold">
              Venue audit history
            </h2>
            {audit.length ? (
              <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
                {audit.map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-wrap justify-between gap-2 p-3 text-sm"
                  >
                    <span>
                      <strong>{human(event.action)}</strong> ·{" "}
                      {event.actor?.name ?? "System"}
                    </span>
                    <time dateTime={event.createdAt}>
                      {time.format(new Date(event.createdAt))} UTC
                    </time>
                    {event.metadata !== null &&
                      typeof event.metadata === "object" &&
                      "reason" in event.metadata &&
                      typeof event.metadata.reason === "string" && (
                        <span className="w-full text-muted">
                          {event.metadata.reason}
                        </span>
                      )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No audit events yet.</p>
            )}
          </section>
        </div>
      }
    />
  );
}
