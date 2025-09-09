import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // ✅ Tailwind plugin
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:9060",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
