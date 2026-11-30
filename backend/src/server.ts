import {getEnv} from "./shared/env";
import {venueSettings} from "./modules/venues/settings";
import {validateDeployment} from "./shared/deployment";
import "dotenv/config";
import { app } from "./app";
import { getPrisma } from "./shared/prisma";

getEnv();
venueSettings();
validateDeployment();
if (process.env.OTEL_EXPORTER_OTLP_ENDPOINT || process.env.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT || process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT) {
  const {registerMonitoring} = await import("./shared/otel");
  registerMonitoring();
}
const server = app.listen(Number(process.env.PORT ?? 3001));
function shutdown() {
  server.close(async () => {
    await getPrisma().$disconnect();
  });
}
process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
