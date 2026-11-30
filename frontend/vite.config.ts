import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const proxy = {
  "^/(api/|robots[.]txt$|sitemap[.]xml$)": "http://127.0.0.1:3001",
};

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
