import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import * as health from "./handlers/health";
import * as telemetry from "./handlers/telemetry";

export const systemRoutes = Router();
systemRoutes.get("/api/health",webHandler(health.GET));
systemRoutes.post("/api/telemetry",webHandler(telemetry.POST));
