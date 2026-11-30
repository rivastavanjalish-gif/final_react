import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { orderPost as paymentsCreateOrderPOST } from "@/modules/payments/http";
import { verifyPost as paymentsVerifyPOST } from "@/modules/payments/http";
import { paymentStatusGet as paymentsIdStatusGET } from "@/modules/payments/http";

export const paymentsRoutes = Router();
paymentsRoutes.post("/api/payments/create-order",webHandler(paymentsCreateOrderPOST));
paymentsRoutes.post("/api/payments/verify",webHandler(paymentsVerifyPOST));
paymentsRoutes.get("/api/payments/:id/status",webHandler(paymentsIdStatusGET));
