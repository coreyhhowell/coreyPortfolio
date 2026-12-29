// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const SITE_URL = "https://coreyhhowell.com";
// For Github pages deployment later
// const SITE_URL = "https://coreyhhowell.github.io";

export default defineConfig({
  site: SITE_URL,
  // For Github pages deployment later
  //base: "/testWeb",
  integrations: [sitemap()],

  // Prefetches internal links on hover/viewport entry for near-instant navigation.
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Schibsted Grotesk ",
      cssVariable: "--ff-display",
      weights: ["400", "500", "600"],
      styles: ["normal", "italic"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Sans",
      cssVariable: "--ff-body",
      weights: ["400", "500", "600"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Mono",
      cssVariable: "--ff-mono",
      weights: ["400", "700"],
      subsets: ["latin"],
    },
  ],
});
