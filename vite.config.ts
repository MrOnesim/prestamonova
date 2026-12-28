import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { handleSubmissionsApi } from "./api/_lib/submissionsApi";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Servidor de desarrollo para las API (/api/submissions) usando la misma
 * lógica que las funciones serverless de Vercel (carpeta api/).
 * Lee DATABASE_URL y ADMIN_PASSCODE desde el archivo .env.
 */
function apiDevPlugin(): Plugin {
  return {
    name: "prestamonova-api-dev",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      for (const key of ["DATABASE_URL", "ADMIN_PASSCODE"]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const url = req.url || "/";
        if (!url.startsWith("/api/submissions")) {
          next();
          return;
        }
        // /api/submissions/:id  →  id
        const match = url.match(/^\/api\/submissions\/([^/?]+)/);
        await handleSubmissionsApi(req, res, match ? decodeURIComponent(match[1]) : undefined);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), apiDevPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});