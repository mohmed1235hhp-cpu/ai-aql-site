import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Standalone config (no @lovable.dev/vite-tanstack-config dependency).
// Deployment target: Cloudflare Pages. To deploy elsewhere (a plain Node
// server / VPS), change `target` below to "node-server" — see DEPLOY.md.
export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      target: "cloudflare-pages",
    }),
    viteReact(),
  ],
});
