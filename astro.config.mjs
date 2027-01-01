import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_ENV === "production" && vercelHost
    ? `https://${vercelHost}`
    : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  output: "static",
  adapter: vercel(),
  integrations: site ? [sitemap()] : [],
  build: {
    inlineStylesheets: "auto",
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
