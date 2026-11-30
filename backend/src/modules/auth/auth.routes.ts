import { handleSession } from "./session";
import { Router } from "express";
import { webHandler } from "@/shared/http/web-handler";
import * as account from "./http";

export const authRoutes = Router();
authRoutes.post("/register", webHandler(account.registerCustomerPost));
authRoutes.post("/register-owner", webHandler(account.registerOwnerPost));
authRoutes.post("/forgot-password", webHandler(account.forgotPasswordPost));
authRoutes.post("/reset-password", webHandler(account.resetPasswordPost));
authRoutes.post("/resend-verification", webHandler(account.resendVerificationPost));
authRoutes.post("/verify-email", webHandler(account.verifyEmailPost));
authRoutes.all("/{*action}", webHandler(handleSession));
