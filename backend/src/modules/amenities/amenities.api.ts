import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { amenitiesGet as amenitiesGET } from "@/modules/venues/public-http";

export const amenitiesRoutes = Router();
amenitiesRoutes.get("/api/amenities",webHandler(amenitiesGET));
