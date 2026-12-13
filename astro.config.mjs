// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://arsyopraza.dev",
  trailingSlash: "never",
  build: {
    format: "file",
    // Inline the CSS (~8 KB gzipped) so it is not a render-blocking request.
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
