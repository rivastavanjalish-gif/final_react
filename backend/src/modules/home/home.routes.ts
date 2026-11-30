import { Router } from "express";
import { webHandler } from "@/shared/http/web-handler";
import { endpoint, success } from "@/shared/api";
import { deploymentSettings } from "@/shared/deployment";
import { currentUser } from "@/shared/auth";
import { featuredVenues } from "@/modules/venues/venue.repository";
import { savedVenueIds } from "@/modules/favorites/service";

export const homeRoutes = Router();
homeRoutes.get("/api/public/config", webHandler(endpoint(async () => success("Configuration loaded.", {supportEmail: deploymentSettings().SUPPORT_EMAIL}))));
homeRoutes.get("/api/home/featured", webHandler(endpoint(async () => {
  const [turfs,user]=await Promise.all([featuredVenues(),currentUser()]);
  const saved=user?.role==="CUSTOMER"?await savedVenueIds(user.id,turfs.map(v=>v.id)):[];
  return success("Featured turfs loaded.",{turfs,saved,role:user?.role});
})));
