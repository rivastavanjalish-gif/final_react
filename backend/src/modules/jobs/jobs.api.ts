import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import * as internalJobsExpireBookings from "./handlers/internal-jobs-expire-bookings";
import * as internalJobsProcessOutbox from "./handlers/internal-jobs-process-outbox";
import * as internalJobsReconcilePayments from "./handlers/internal-jobs-reconcile-payments";
import * as internalJobsRemindBookings from "./handlers/internal-jobs-remind-bookings";
import * as internalMetrics from "./handlers/internal-metrics";
import * as jobsAvailability from "./handlers/jobs-availability";
import * as internalCronJob from "./handlers/internal-cron-job";

export const jobsRoutes = Router();
jobsRoutes.post("/api/internal/jobs/expire-bookings",webHandler(internalJobsExpireBookings.POST));
jobsRoutes.post("/api/internal/jobs/process-outbox",webHandler(internalJobsProcessOutbox.POST));
jobsRoutes.post("/api/internal/jobs/reconcile-payments",webHandler(internalJobsReconcilePayments.POST));
jobsRoutes.post("/api/internal/jobs/remind-bookings",webHandler(internalJobsRemindBookings.POST));
jobsRoutes.get("/api/internal/metrics",webHandler(internalMetrics.GET));
jobsRoutes.post("/api/jobs/availability",webHandler(jobsAvailability.POST));
jobsRoutes.get("/api/internal/cron/:job",webHandler(internalCronJob.GET));
