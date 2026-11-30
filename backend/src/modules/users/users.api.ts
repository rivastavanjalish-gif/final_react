import { Router } from "express";
import {webHandler} from "@/shared/http/web-handler";
import * as usersMe from "./handlers/users-me";
import * as usersMePassword from "./handlers/users-me-password";

export const usersRoutes = Router();
usersRoutes.get("/api/users/me",webHandler(usersMe.GET));
usersRoutes.patch("/api/users/me",webHandler(usersMe.PATCH));
usersRoutes.patch("/api/users/me/password",webHandler(usersMePassword.PATCH));
