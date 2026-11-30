import {webHandler} from "@/shared/http/web-handler";
import {Router} from "express";
import {endpoint,success,AppError} from "@/shared/api";
import {currentUser} from "@/shared/auth";
import {savedVenueIds} from "@/modules/favorites/service";
import {discoveryQuery} from "./venue.validation";
import {throttleDiscovery} from "./http";
import {listAmenities} from "@/modules/amenities/service";
import {listCities} from "./public-http";
import {discoverVenues} from "./venue.repository";
export const discoveryRoutes=Router();
discoveryRoutes.get("/api/discovery",webHandler(endpoint(async request=>{
  const search=new URL(request.url).searchParams;
  const raw=Object.fromEntries([...search].filter(([key,v])=>v && search.getAll(key).length===1));
  const validation = discoveryQuery.safeParse(raw);
  const filters = validation.success
    ? validation.data
    : discoveryQuery.parse({});
  let limited = false;
  try {
    await throttleDiscovery(request.headers);
  } catch (error) {
    if (!(error instanceof AppError) || error.status !== 429) throw error;
    limited = true;
  }

  const [results, cities, amenities, user] = limited
    ? ([
        { venues: [], pagination: { total: 0, pages: 0 } },
        [],
        [],
        null,
      ] as const)
    : await Promise.all([
        discoverVenues(filters),
        listCities(),
        listAmenities(),
        currentUser(),
      ]);
  const saved =
    user?.role === "CUSTOMER"
      ? await savedVenueIds(
          user.id,
          results.venues.map((venue) => venue.id),
        )
      : [];
return success("Discovery loaded.",{limited,filters,results,cities,amenities,role:user?.role,saved,params:validation.success?new URLSearchParams(raw).toString():"",error:validation.success?null:validation.error.issues[0].message});
})));
