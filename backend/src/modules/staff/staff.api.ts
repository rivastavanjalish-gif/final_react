import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import { staffAccept as staffInvitationsAcceptPOST } from "@/modules/operations/http";

export const staffRoutes = Router();
staffRoutes.post("/api/staff/invitations/accept",webHandler(staffInvitationsAcceptPOST));
