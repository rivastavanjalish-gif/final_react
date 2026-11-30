import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { notificationsGet as notificationsGET } from "@/modules/notifications/http";
import { readAllPatch as notificationsReadAllPATCH } from "@/modules/notifications/http";
import { countGet as notificationsUnreadCountGET } from "@/modules/notifications/http";
import { readPatch as notificationsIdReadPATCH } from "@/modules/notifications/http";

export const notificationsRoutes = Router();
notificationsRoutes.get("/api/notifications",webHandler(notificationsGET));
notificationsRoutes.patch("/api/notifications/read-all",webHandler(notificationsReadAllPATCH));
notificationsRoutes.get("/api/notifications/unread-count",webHandler(notificationsUnreadCountGET));
notificationsRoutes.patch("/api/notifications/:id/read",webHandler(notificationsIdReadPATCH));
