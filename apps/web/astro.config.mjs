// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [react(), tailwind()],
  vite: {
    define: {
      'import.meta.env.API_URL': JSON.stringify(process.env.API_URL),
    },
  },
  server: {
    host: true,
  },
});

