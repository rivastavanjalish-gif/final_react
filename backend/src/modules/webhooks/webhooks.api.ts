import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { webhookPost as webhooksRazorpayPOST } from "@/modules/payments/http";

export const webhooksRoutes = Router();
webhooksRoutes.post("/api/webhooks/razorpay",webHandler(webhooksRazorpayPOST));
