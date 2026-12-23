import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { contentPlugin } from "./plugins/content";

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), contentPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
