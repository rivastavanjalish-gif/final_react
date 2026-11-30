import { Router } from "express";
import { z } from "zod";
import { AppError } from "@/shared/api";
import { getPrisma } from "@/shared/prisma";
import { webHandler } from "@/shared/http/web-handler";
import { roleRoute, json } from "@/modules/venues/http";
import { venueScope } from "@/modules/permissions/operations";
import { findProfile } from "@/modules/users/repository";
import { bookingHistoryQuery } from "@/modules/bookings/booking.validation";
import { bookingList } from "@/modules/bookings/booking.repository";
import { notificationList, unreadCount } from "@/modules/notifications/service";

export const customerDashboardRoutes = Router();

customerDashboardRoutes.get(
  "/api/customer-dashboard",
  webHandler(
    roleRoute("CUSTOMER", async (_request, id) => {
      const [profile, workspace] = await Promise.all([
        findProfile(id),
        getPrisma().venue.findFirst({
          where: venueScope({ role: "CUSTOMER", id }, "calendar"),
          select: { id: true },
        }),
      ]);
      if (!profile || profile.status !== "ACTIVE")
        throw new AppError(401, "UNAUTHENTICATED", "Sign in to continue.");
      return json("Dashboard loaded.", {
        profile,
        hasVenueWorkspace: Boolean(workspace),
      });
    }),
  ),
);

customerDashboardRoutes.get(
  "/api/customer-dashboard/bookings",
  webHandler(
    roleRoute("CUSTOMER", async (request, id) => {
      const parsed = bookingHistoryQuery.safeParse(
        Object.fromEntries(new URL(request.url).searchParams),
      );
      const { status, page } = parsed.success
        ? parsed.data
        : bookingHistoryQuery.parse({});
      const past = status === "PAST_CONFIRMED";
      return json("Booking history loaded.", {
        ...(await bookingList(
          id,
          past ? "CONFIRMED" : status,
          page,
          past ? "past" : "upcoming",
        )),
        status,
        page,
      });
    }),
  ),
);

const pageQuery = z.coerce.number().int().min(1).max(1000);
customerDashboardRoutes.get(
  "/api/customer-dashboard/notifications",
  webHandler(
    roleRoute("CUSTOMER", async (request, id) => {
      const parsed = pageQuery.safeParse(
        new URL(request.url).searchParams.get("page"),
      );
      const page = parsed.success ? parsed.data : 1;
      const [items, unread, total] = await Promise.all([
        notificationList(id, page),
        unreadCount(id),
        getPrisma().notification.count({ where: { userId: id } }),
      ]);
      return json("Notifications loaded.", { items, unread, total });
    }),
  ),
);
