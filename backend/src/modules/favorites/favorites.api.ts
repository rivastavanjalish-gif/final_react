import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { favoritesGet as favoritesGET, favoritesPost as favoritesPOST } from "@/modules/favorites/http";
import { favoriteDelete as favoritesVenueIdDELETE } from "@/modules/favorites/http";

export const favoritesRoutes = Router();
favoritesRoutes.get("/api/favorites",webHandler(favoritesGET));
favoritesRoutes.post("/api/favorites",webHandler(favoritesPOST));
favoritesRoutes.delete("/api/favorites/:venueId",webHandler(favoritesVenueIdDELETE));
