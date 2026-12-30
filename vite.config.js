import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  root: "client",
  appType: "mpa",
  plugins: [react()],
  server: {
    fs: { allow: [resolve("client"), resolve("node_modules")] },
  },
  build: { outDir: "../dist", emptyOutDir: true },
});
