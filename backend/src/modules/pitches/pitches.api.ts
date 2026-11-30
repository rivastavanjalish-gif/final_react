import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { availabilityGet as pitchesPitchIdAvailabilityGET } from "@/modules/venues/public-http";

export const pitchesRoutes = Router();
pitchesRoutes.get("/api/pitches/:pitchId/availability",webHandler(pitchesPitchIdAvailabilityGET));
