import { redirect, type LoaderFunctionArgs } from "react-router-dom";
import { getSessionUser } from "@/features/auth/api";
import { requestData } from "@/shared/api/request-data";
import { dashboardHref } from "./dashboard-nav";
import { dashboardPath, type UserRole } from "./navigation";
export type Profile = {
  name: string;
  phone: string | null;
  email: string;
  role: UserRole;
  ownerProfile?: {
    verificationStatus: "APPROVED" | "PENDING" | "REJECTED";
    businessName: string;
    businessPhone: string;
  } | null;
};
export type DashboardData = {
  profile: Profile;
  hasVenueWorkspace: boolean;
  venueCounts?: [number, number, number] | null;
};
export async function customerDashboardLoader({ request }: LoaderFunctionArgs) {
  const user = await getSessionUser();
  if (!user) return redirect("/login");
  if (user.role !== "CUSTOMER") return redirect(dashboardPath[user.role]);
  const url = new URL(request.url);
  if (url.pathname === "/dashboard") {
    const section = url.searchParams.get("section");
    if (
      section &&
      ["turfs", "favorites", "bookings", "notifications"].includes(section)
    )
      return redirect(dashboardHref(user.role, section));
  }
  return requestData<DashboardData>("/api/customer-dashboard");
}
export function pageNumber(request: Request) {
  const parsed = Number(new URL(request.url).searchParams.get("page") ?? 1);
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= 1000 ? parsed : 1;
}

export async function adminDashboardLoader() {
  const user = await getSessionUser();
  if (!user) return redirect("/login");
  if (user.role !== "ADMIN") return redirect(dashboardPath[user.role]);
  const { user: profile } = await requestData<{ user: Profile }>(
    "/api/users/me",
  );
  return { profile, hasVenueWorkspace: false };
}
