import { Router } from "express";
import { AppError, endpoint, success } from "@/shared/api";
import { requireUser, assertRole } from "@/shared/auth";
import { getPrisma } from "@/shared/prisma";
import { webHandler } from "@/shared/http/web-handler";
import {
  rolesWith,
  venueScope,
  type Permission,
} from "@/modules/permissions/operations";
import { findProfile } from "@/modules/users/repository";
import { ownerVenueCounts } from "@/modules/venues/venue.repository";
import { operationVenues } from "./queries";

const permissions = {
  calendar: "calendar",
  bookings: "calendar",
  "check-in": "attend",
  analytics: "finance",
  refunds: "refund",
  coupons: "coupons",
  customers: "customers",
  staff: "staff",
  policies: "policies",
  payments: "finance",
  reports: "finance",
  reviews: "reviews",
} as const satisfies Record<string, Permission>;

const staffNavigation = {
  overview: "finance",
  calendar: "calendar",
  reservations: "calendar",
  "check-in": "attend",
  customers: "customers",
  reviews: "reviews",
  revenue: "finance",
  payments: "finance",
  refunds: "refund",
  reports: "finance",
} as const satisfies Record<string, Permission>;

export const workspaceRoutes = Router();
workspaceRoutes.get(
  "/api/workspaces/:area/:page",
  webHandler(
    endpoint(
      async (
        _request,
        context: { params: Promise<{ area: string; page: string }> },
      ) => {
        const { area, page } = await context.params;
        if (
          !Object.hasOwn(permissions, page) ||
          !["owner", "admin"].includes(area)
        ) {
          throw new AppError(
            404,
            "WORKSPACE_NOT_FOUND",
            "Workspace not found.",
          );
        }
        const permission = permissions[page as keyof typeof permissions];
        const user = await requireUser();
        let staffSections: string[] | undefined;
        if (area === "admin") assertRole(user, "ADMIN");
        else if (user.role === "ADMIN")
          return success("Dashboard available.", {
            redirect: "/admin/dashboard",
          });
        else if (user.role === "CUSTOMER") {
          const db = getPrisma();
          if (
            !(await db.venue.count({ where: venueScope(user, permission) }))
          ) {
            const calendar = await db.venue.count({
              where: venueScope(user, "calendar"),
            });
            return success("Dashboard available.", {
              redirect: calendar ? "/owner/calendar" : "/dashboard",
            });
          }
          const assignments = await db.staffMember.findMany({
            where: {
              userId: user.id,
              status: "ACTIVE",
              assignments: { some: { venue: venueScope(user, "calendar") } },
            },
            select: { role: true },
          });
          staffSections = Object.entries(staffNavigation)
            .filter(([, required]) =>
              assignments.some(({ role }) =>
                rolesWith(required).includes(role),
              ),
            )
            .map(([section]) => section);
        }
        const [profile, venues] = await Promise.all([
          findProfile(user.id),
          operationVenues(user, permission),
        ]);
        if (!profile || profile.status !== "ACTIVE")
          throw new AppError(401, "UNAUTHENTICATED", "Sign in to continue.");
        const unapproved =
          user.role === "OWNER" &&
          profile.ownerProfile?.verificationStatus !== "APPROVED";
        return success("Workspace loaded.", {
          profile,
          venues,
          staffSections,
          unapproved,
        });
      },
    ),
  ),
);

workspaceRoutes.get(
  "/api/owner-dashboard/profile",
  webHandler(
    endpoint(async () => {
      const user = await requireUser();
      assertRole(user, "OWNER");
      const profile = await findProfile(user.id);
      if (!profile || profile.status !== "ACTIVE")
        throw new AppError(401, "UNAUTHENTICATED", "Sign in to continue.");
      const venueCounts =
        profile.ownerProfile?.verificationStatus === "APPROVED"
          ? await ownerVenueCounts(user.id)
          : null;
      return success("Dashboard loaded.", { profile, venueCounts });
    }),
  ),
);
