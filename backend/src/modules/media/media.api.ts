import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import * as venueMediaId from "./handlers/venue-media-id";

export const mediaRoutes = Router();
mediaRoutes.get("/api/venue-media/:id",webHandler(venueMediaId.GET));
