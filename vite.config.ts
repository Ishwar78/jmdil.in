import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true, // ok on Vite 5+
  },
  build: {
    outDir: "dist/spa",
  },
  plugins: [react(), expressPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // dev only
    async configureServer(vite) {
      // ⬇️ dynamic import so server deps (dotenv, mongoose, etc.) are not
      // required during config load
      const { createServer } = await import("./server");
      const app = createServer(); // should RETURN an Express app (do not .listen here)
      vite.middlewares.use(app);
    },
  };
}
