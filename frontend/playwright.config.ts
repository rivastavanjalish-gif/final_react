import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  snapshotPathTemplate:
    fileURLToPath(new URL("./tests/baseline/", import.meta.url)) + "{arg}{ext}",
  workers: 1,
  updateSnapshots: "none",
  use: {
    baseURL: "http://localhost:5181",
    timezoneId: "Asia/Kolkata",
    colorScheme: "light",
  },
  webServer: {
    command:
      "bun run build && bunx --no-install vite preview --host 127.0.0.1 --port 5181 --strictPort",
    url: "http://localhost:5181",
    reuseExistingServer: false,
  },
});
