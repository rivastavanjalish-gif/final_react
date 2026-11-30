import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { citiesGet as locationsCitiesGET } from "@/modules/venues/public-http";
import { venuesGet as venuesGET } from "@/modules/venues/public-http";
import * as venuesSlug from "./handlers/venues-slug";
import { addonsPublicGet as venuesSlugAddonsGET } from "@/modules/addons/http";
import * as venuesSlugPitches from "./handlers/venues-slug-pitches";
import { publicReviewGet as venuesSlugReviewsGET } from "@/modules/operations/http";

export const venuesRoutes = Router();
venuesRoutes.get("/api/locations/cities",webHandler(locationsCitiesGET));
venuesRoutes.get("/api/venues",webHandler(venuesGET));
venuesRoutes.get("/api/venues/:slug",webHandler(venuesSlug.GET));
venuesRoutes.get("/api/venues/:slug/addons",webHandler(venuesSlugAddonsGET));
venuesRoutes.get("/api/venues/:slug/pitches",webHandler(venuesSlugPitches.GET));
venuesRoutes.get("/api/venues/:slug/reviews",webHandler(venuesSlugReviewsGET));
