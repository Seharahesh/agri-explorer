import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // while developing, send /api requests to the Node server
  server: { proxy: { "/api": "http://localhost:3000" } },
});
