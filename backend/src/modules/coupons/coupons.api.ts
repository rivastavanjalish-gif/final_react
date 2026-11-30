import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { validateCoupon as couponsValidatePOST } from "@/modules/operations/http";

export const couponsRoutes = Router();
couponsRoutes.post("/api/coupons/validate",webHandler(couponsValidatePOST));
