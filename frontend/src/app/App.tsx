import {
  OwnerVenueList,
  NewVenue,
  ManageVenue,
  PreviewVenue,
  ManagePitch,
  AdminVenueList,
  AdminVenue,
} from "@/features/venues/management-pages";
import {
  adminVenueLoader,
  ownerVenueLoader,
} from "@/features/venues/management-loaders";
import {
  WorkspacePage,
  workspaceLoader,
} from "@/features/workspace/workspace-page";
import AdminOverview, { adminOverviewLoader } from "@/features/admin/dashboard";
import AdminSystem, { systemLoader } from "@/features/admin/system";
import AdminIntegrity, { integrityLoader } from "@/features/admin/integrity";
import AdminSettings, { settingsLoader } from "@/features/admin/settings";
import AdminRecords, { recordsLoader } from "@/features/admin/records";
import { adminDashboardLoader } from "@/features/dashboard/loader";
import StaffInvitation from "@/features/staff/invitation";
import CustomerOverview from "@/features/dashboard/overview";
import BookingHistory, { bookingsLoader } from "@/features/dashboard/bookings";
import FavoritesPage, { favoritesLoader } from "@/features/dashboard/favorites";
import NotificationsPage, {
  notificationsLoader,
} from "@/features/dashboard/notifications";
import { customerDashboardLoader } from "@/features/dashboard/loader";
import {
  BookingPage,
  CheckoutPage,
  bookingLoader,
} from "@/features/bookings/pages";
import VenueDetail, { venueLoader } from "@/features/venues/detail";
import ReviewsPage, { reviewsLoader } from "@/features/venues/reviews";
import TurfSearch, { discoveryLoader } from "@/features/venues/discovery";
import ForgotPassword from "@/features/auth/pages/forgot-password";
import Register from "@/features/auth/pages/register";
import RegisterOwner from "@/features/auth/pages/register-owner";
import ResendVerification from "@/features/auth/pages/resend-verification";
import ResetPassword from "@/features/auth/pages/reset-password";
import VerifyEmail from "@/features/auth/pages/verify-email";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  redirect,
  Route,
} from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { RouteError } from "@/features/errors/pages/route-error";
import NotFound from "@/features/errors/pages/not-found";

import LoginPage, { loginLoader } from "@/features/auth/pages/login";
import { getSessionUser } from "@/features/auth/api";
import { turfReturnPath } from "@/features/auth/return-path";
import HomePage, { homeLoader } from "@/features/home/home-page";
import {
  PolicyPage,
  type PolicyPageName,
} from "@/features/policies/policy-page";
import { apiRequest } from "@/shared/api/client";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<RouteError />}>
      <Route id="public" loader={getSessionUser}>
        <Route path="staff/invitation" element={<StaffInvitation />} />
        <Route
          path="checkout/:bookingId"
          element={<CheckoutPage />}
          loader={bookingLoader}
        />
        <Route
          path="bookings/:bookingId"
          element={<BookingPage />}
          loader={bookingLoader}
        />
        <Route
          path="bookings/:bookingId/confirmation"
          element={<BookingPage confirmation />}
          loader={bookingLoader}
        />
        <Route
          path="turfs/:slug"
          loader={venueLoader}
          element={<VenueDetail />}
        />
        <Route
          path="turfs/:slug/reviews"
          loader={reviewsLoader}
          element={<ReviewsPage />}
        />
        <Route path="turfs" loader={discoveryLoader} element={<TurfSearch />} />
        <Route index loader={homeLoader} element={<HomePage />} />
        {(
          [
            "privacy",
            "terms",
            "contact",
            "cancellation-policy",
            "refund-policy",
          ] as PolicyPageName[]
        ).map((page) => (
          <Route
            key={page}
            path={page}
            loader={async () => {
              const r = await apiRequest("/api/public/config");
              return (await r.json()).data.supportEmail ?? null;
            }}
            element={<PolicyPage page={page} />}
          />
        ))}
      </Route>
      <Route
        path="/dashboard"
        id="customer-dashboard"
        loader={customerDashboardLoader}
      >
        <Route index element={<CustomerOverview />} />
        <Route
          path="bookings"
          element={<BookingHistory />}
          loader={bookingsLoader}
        />
        <Route
          path="favorites"
          element={<FavoritesPage />}
          loader={favoritesLoader}
        />
        <Route
          path="notifications"
          element={<NotificationsPage />}
          loader={notificationsLoader}
        />
      </Route>
      <Route path="/admin" id="admin-dashboard" loader={adminDashboardLoader}>
        <Route
          path="venues"
          loader={adminVenueLoader()}
          element={<AdminVenueList />}
        />
        <Route
          path="venues/:id"
          loader={adminVenueLoader(true)}
          element={<AdminVenue />}
        />
        {(
          [
            "bookings",
            "coupons",
            "payments",
            "refunds",
            "reports",
            "reviews",
          ] as const
        ).map((page) => (
          <Route
            key={page}
            path={page}
            loader={workspaceLoader(page, true)}
            element={<WorkspacePage page={page} admin />}
          />
        ))}
        <Route
          path="dashboard"
          element={<AdminOverview />}
          loader={adminOverviewLoader}
        />
        <Route path="system" element={<AdminSystem />} loader={systemLoader} />
        <Route
          path="system/integrity"
          element={<AdminIntegrity />}
          loader={integrityLoader}
        />
        <Route
          path="settings"
          element={<AdminSettings />}
          loader={settingsLoader}
        />
        <Route
          path="users"
          element={<AdminRecords section="users" />}
          loader={recordsLoader("users")}
        />
        <Route
          path="owners"
          element={<AdminRecords section="owners" />}
          loader={recordsLoader("owners")}
        />
        <Route
          path="audit-logs"
          element={<AdminRecords section="audit" />}
          loader={recordsLoader("audit")}
        />
      </Route>
      {(
        [
          "analytics",
          "bookings",
          "calendar",
          "check-in",
          "coupons",
          "customers",
          "payments",
          "policies",
          "refunds",
          "reports",
          "reviews",
          "staff",
        ] as const
      ).map((page) => (
        <Route
          key={page}
          path={`/owner/${page}`}
          loader={workspaceLoader(page)}
          element={<WorkspacePage page={page} />}
        />
      ))}
      <Route
        path="/owner/venues"
        loader={ownerVenueLoader("list")}
        element={<OwnerVenueList />}
      />
      <Route
        path="/owner/venues/new"
        loader={ownerVenueLoader("new")}
        element={<NewVenue />}
      />
      <Route
        path="/owner/venues/:id"
        loader={ownerVenueLoader("edit")}
        element={<ManageVenue />}
      />
      <Route
        path="/owner/venues/:id/preview"
        loader={ownerVenueLoader("preview")}
        element={<PreviewVenue />}
      />
      <Route
        path="/owner/venues/:id/pitches/:pitchId"
        loader={ownerVenueLoader("pitch")}
        element={<ManagePitch />}
      />
      <Route
        path="/owner/dashboard"
        loader={workspaceLoader("analytics", false, true)}
        element={<WorkspacePage page="analytics" overview />}
      />
      <Route path="/login" loader={loginLoader} element={<LoginPage />} />
      <Route
        path="/account"
        loader={async ({ request }) => {
          const user = await getSessionUser();
          const next = turfReturnPath(
            new URL(request.url).searchParams.get("next"),
          );
          return redirect(
            user
              ? (next ??
                  {
                    ADMIN: "/admin/dashboard",
                    OWNER: "/owner/dashboard",
                    CUSTOMER: "/dashboard",
                  }[user.role])
              : "/login",
          );
        }}
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register-owner" element={<RegisterOwner />} />
      <Route path="/resend-verification" element={<ResendVerification />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);
export function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-md bg-accent p-3 font-bold text-forest focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </ThemeProvider>
  );
}
