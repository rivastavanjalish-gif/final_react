import { redirect, type LoaderFunctionArgs } from "react-router-dom";
import { getSessionUser } from "@/features/auth/api";
import { dashboardPath } from "@/features/dashboard/navigation";
import type { Profile } from "@/features/dashboard/loader";
import { ApiRequestError, requestData } from "@/shared/api/request-data";

type OwnerVenuePage = "list" | "new" | "edit" | "preview" | "pitch";

async function managementData(path: string, signal: AbortSignal) {
  try {
    return await requestData<unknown>(
      path,
      "GET",
      undefined,
      undefined,
      signal,
    );
  } catch (error) {
    if (error instanceof ApiRequestError && [404, 422].includes(error.status)) {
      throw new Response(null, { status: 404 });
    }
    throw error;
  }
}

export const ownerVenueLoader =
  (page: OwnerVenuePage) =>
  async ({ params, request }: LoaderFunctionArgs) => {
    const user = await getSessionUser();
    if (!user) return redirect("/login");
    if (user.role !== "OWNER") return redirect(dashboardPath[user.role]);
    if (page === "new") {
      const { profile } = await requestData<{ profile: Profile }>(
        "/api/owner-dashboard/profile",
      );
      return {
        profile,
        approved: profile.ownerProfile?.verificationStatus === "APPROVED",
      };
    }
    const id = encodeURIComponent(params.id ?? "");
    const pitchId = encodeURIComponent(params.pitchId ?? "");
    const path =
      page === "list"
        ? "/api/owner/venue-pages"
        : page === "pitch"
          ? `/api/owner/venue-pages/${id}/pitches/${pitchId}`
          : `/api/owner/venue-pages/${id}`;
    const search = new URL(request.url).searchParams;
    search.delete("preview");
    if (page === "preview") search.set("preview", "1");
    return managementData(`${path}?${search}`, request.signal);
  };

export const adminVenueLoader =
  (detail = false) =>
  async ({ params, request }: LoaderFunctionArgs) => {
    const user = await getSessionUser();
    if (!user) return redirect("/login");
    if (user.role !== "ADMIN") return redirect(dashboardPath[user.role]);
    const path = detail
      ? `/api/admin/venues/${encodeURIComponent(params.id ?? "")}`
      : "/api/admin/venue-pages" + new URL(request.url).search;
    return managementData(path, request.signal);
  };
