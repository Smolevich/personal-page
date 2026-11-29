/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pageData } from "./src/lib/pageData.plugin";

// base is the GitHub Pages sub-path; Cloudflare Pages or your own domain builds with BASE_PATH=/.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/personal-page/",
  plugins: [react(), pageData(process.env.DATA_PATH ?? "data/data.json")],
  // The theme gallery is a second, client-only page next to the prerendered one.
  build: { rollupOptions: { input: { main: "index.html", gallery: "gallery.html" } } },
  test: {
    environment: "jsdom",
    setupFiles: ["src/test/setup.ts"],
    // An agent harness can put a worktree with its own copy of every test inside the repo.
    exclude: ["**/node_modules/**", "**/dist/**", "**/dist-ssr/**", "**/.claude/**"],
  },
});
