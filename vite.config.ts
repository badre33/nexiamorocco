import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const buildDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Africa/Casablanca" }).format(new Date());

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  define: { __BUILD_DATE__: JSON.stringify(buildDate) },
  plugins: [
    react(),
    {
      name: "article-build-date",
      transformIndexHtml: () => [{ tag: "meta", attrs: { name: "nexia-build-date", content: buildDate } }],
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
