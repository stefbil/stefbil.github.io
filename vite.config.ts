import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Keep in sync with the routes in src/App.tsx.
const pageRoutes = ["projects", "music", "publications"];

/**
 * GitHub Pages only serves files that exist, so opening /publications directly fails.
 * Write a copy of index.html for each route, plus a 404.html for unknown addresses.
 */
const githubPagesRoutes = (): Plugin => {
  let outDir = "dist";
  return {
    name: "github-pages-routes",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = path.join(outDir, "index.html");
      if (!fs.existsSync(index)) return;
      fs.copyFileSync(index, path.join(outDir, "404.html"));
      for (const route of pageRoutes) {
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.copyFileSync(index, path.join(outDir, route, "index.html"));
      }
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), githubPagesRoutes(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
}));
