import { Router } from "express";
import { live, ready } from "./health";

export const systemRoutes = Router();
for (const [path, check] of [["/live", live], ["/ready", ready]] as const) {
  systemRoutes.get(path, async (_request, response) => {
    const result = await check();
    response.status(result.status).set("Cache-Control", "no-store").json(await result.json());
  });
}
