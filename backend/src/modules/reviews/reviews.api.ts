import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { reviewPatch as reviewsIdPATCH } from "@/modules/operations/http";
import { reviewReport as reviewsIdReportPOST } from "@/modules/operations/http";

export const reviewsRoutes = Router();
reviewsRoutes.patch("/api/reviews/:id",webHandler(reviewsIdPATCH));
reviewsRoutes.post("/api/reviews/:id/report",webHandler(reviewsIdReportPOST));
