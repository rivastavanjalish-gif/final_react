import { Router } from "express";
import { getPrisma } from "@/shared/prisma";
import { webHandler } from "@/shared/http/web-handler";
import { json, roleRoute } from "@/modules/venues/http";
import { platformMetrics } from "./operations";
import {
  listRecentAuditEvents,
  listRecentOwners,
  listRecentUsers,
} from "@/modules/users/admin-repository";

export const adminDashboardRoutes = Router();
adminDashboardRoutes.get(
  "/api/admin/dashboard/summary",
  webHandler(
    roleRoute("ADMIN", async (_req, id) => {
      const [totals, admins] = await Promise.all([
        platformMetrics({ id, role: "ADMIN" }),
        getPrisma().user.count({ where: { role: "ADMIN" } }),
      ]);
      return json("Platform metrics loaded.", { totals, admins });
    }),
  ),
);
adminDashboardRoutes.get(
  "/api/admin/dashboard/users",
  webHandler(
    roleRoute("ADMIN", async () =>
      json("Accounts loaded.", { users: await listRecentUsers() }),
    ),
  ),
);
adminDashboardRoutes.get(
  "/api/admin/dashboard/owners",
  webHandler(
    roleRoute("ADMIN", async () =>
      json("Owners loaded.", { owners: await listRecentOwners() }),
    ),
  ),
);
adminDashboardRoutes.get(
  "/api/admin/dashboard/audit",
  webHandler(
    roleRoute("ADMIN", async () =>
      json("Audit records loaded.", { audit: await listRecentAuditEvents() }),
    ),
  ),
);
