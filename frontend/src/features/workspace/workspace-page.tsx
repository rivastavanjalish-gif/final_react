import {
  redirect,
  useLoaderData,
  useSearchParams,
  type LoaderFunctionArgs,
} from "react-router-dom";
import { Dashboard } from "@/features/dashboard/dashboard";
import { dashboardHref } from "@/features/dashboard/dashboard-nav";
import { dashboardPath } from "@/features/dashboard/navigation";
import type { DashboardData, Profile } from "@/features/dashboard/loader";
import { getSessionUser } from "@/features/auth/api";
import { requestData } from "@/shared/api/request-data";
import type { OperationVenuesData } from "./contracts";
import { CalendarWorkspace } from "./calendar";
import { ReservationWorkspace } from "./reservations";
import { AnalyticsWorkspace } from "./analytics";
import {
  CheckInWorkspace,
  CouponWorkspace,
  CustomerWorkspace,
  PolicyWorkspace,
  RefundWorkspace,
  ReportsWorkspace,
  StaffWorkspace,
} from "./management";
import { ReviewWorkspace } from "./review-workspace";

export const pageDetails = {
  calendar: [
    "calendar",
    "calendar",
    "Booking calendar",
    "Manage availability and reservations by date and pitch.",
  ],
  bookings: [
    "reservations",
    "calendar",
    "Reservations",
    "Search and manage online and offline reservations.",
  ],
  "check-in": [
    "check-in",
    "attend",
    "Check-in",
    "Verify arrivals and update attendance.",
  ],
  analytics: [
    "revenue",
    "finance",
    "Analytics",
    "Track bookings, occupancy, collections, and refunds.",
  ],
  refunds: [
    "refunds",
    "refund",
    "Refunds",
    "Review refund requests and settlement status.",
  ],
  coupons: [
    "coupons",
    "coupons",
    "Coupons",
    "Manage discount codes and redemption limits.",
  ],
  customers: [
    "customers",
    "customers",
    "Customers",
    "View registered and guest activity at assigned venues.",
  ],
  staff: [
    "staff",
    "staff",
    "Staff",
    "Invite teammates and manage their venue access.",
  ],
  policies: [
    "policies",
    "policies",
    "Booking policies",
    "Configure cancellation terms for future bookings.",
  ],
  payments: [
    "payments",
    "finance",
    "Payments",
    "Review online captures and recorded offline payments.",
  ],
  reports: [
    "reports",
    "finance",
    "Reports",
    "Filter business records and export authorized results.",
  ],
  reviews: [
    "reviews",
    "reviews",
    "Reviews",
    "Manage replies and review moderation.",
  ],
} as const;

export function WorkspacePage({
  page,
  admin = false,
  overview = false,
  reference,
}: {
  page: keyof typeof pageDetails;
  admin?: boolean;
  overview?: boolean;
  reference?: string;
}) {
  const [section, , title, description] = pageDetails[page];
  const data = useLoaderData() as WorkspaceData;
  const [params] = useSearchParams();
  reference ??= params.get("ref")?.slice(0, 80);
  const { profile, venues, staffSections, unapproved, venueCounts } = data;
  if (
    overview &&
    (unapproved ||
      (params.get("section") && params.get("section") !== "overview"))
  ) {
    return (
      <Dashboard
        role="OWNER"
        section={params.get("section") ?? undefined}
        data={{ profile, hasVenueWorkspace: false, venueCounts }}
      />
    );
  }
  if (!admin && unapproved && !venues.length) {
    return (
      <Dashboard
        data={{ profile, hasVenueWorkspace: false, venueCounts }}
        role="OWNER"
        section={section}
        pageTitle={title}
        pageDescription={description}
        content={
          <p className="rounded-xl border border-border bg-surface p-5">
            This operation requires owner approval.
          </p>
        }
      />
    );
  }
  const content = {
    calendar: <CalendarWorkspace venues={venues} />,
    bookings: <ReservationWorkspace venues={venues} reference={reference} />,
    analytics: <AnalyticsWorkspace venues={venues} />,
    "check-in": <CheckInWorkspace />,
    customers: <CustomerWorkspace />,
    staff: <StaffWorkspace venues={venues} />,
    refunds: <RefundWorkspace admin={admin} />,
    coupons: <CouponWorkspace venues={venues} admin={admin} />,
    policies: <PolicyWorkspace venues={venues} />,
    payments: (
      <ReportsWorkspace venues={venues} admin={admin} initial="payments" />
    ),
    reports: <ReportsWorkspace venues={venues} admin={admin} />,
    reviews: <ReviewWorkspace admin={admin} />,
  }[page];
  return (
    <Dashboard
      data={{ profile, hasVenueWorkspace: false, venueCounts }}
      role={admin ? "ADMIN" : "OWNER"}
      section={
        overview
          ? "overview"
          : admin && page === "bookings"
            ? "bookings"
            : section
      }
      staffSections={staffSections}
      pageTitle={overview ? "Operations overview" : title}
      pageDescription={description}
      content={content}
    />
  );
}

type WorkspaceData = {
  profile: Profile;
  venues: OperationVenuesData;
  staffSections?: string[];
  unapproved?: boolean;
  venueCounts?: DashboardData["venueCounts"];
};
export function workspaceLoader(
  page: keyof typeof pageDetails,
  admin = false,
  overview = false,
) {
  return async ({ request }: LoaderFunctionArgs) => {
    const user = await getSessionUser();
    if (!user) return redirect("/login");
    if (admin && user.role !== "ADMIN")
      return redirect(dashboardPath[user.role]);
    if (!admin && user.role === "ADMIN") return redirect(dashboardPath.ADMIN);
    if (overview) {
      const section = new URL(request.url).searchParams.get("section");
      if (section && ["turfs", "pricing"].includes(section))
        return redirect(dashboardHref("OWNER", section));
      if (user.role === "OWNER") {
        const info = await requestData<
          Pick<WorkspaceData, "profile" | "venueCounts">
        >("/api/owner-dashboard/profile");
        const unapproved =
          info.profile.ownerProfile?.verificationStatus !== "APPROVED";
        if (unapproved || (section && section !== "overview"))
          return { ...info, venues: [], unapproved };
      }
    }
    const data = await requestData<WorkspaceData | { redirect: string }>(
      `/api/workspaces/${admin ? "admin" : "owner"}/${page}`,
      "GET",
      undefined,
      undefined,
      request.signal,
    );
    return "redirect" in data ? redirect(data.redirect) : data;
  };
}
