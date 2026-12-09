import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: {
    // The browser only ever talks to homing; the loft lives behind /api.
    proxy: {
      "/api": {
        target: "http://localhost:8149",
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
  test: { environment: "jsdom", setupFiles: "src/test/setup.ts", unstubGlobals: true },
});
