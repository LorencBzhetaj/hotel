import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    // Split vendor chunks so the main bundle stays small
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:  ["react", "react-dom", "react-router-dom"],
          redux:   ["@reduxjs/toolkit", "react-redux"],
        },
      },
    },
    // Raise chunk warning threshold slightly (default 500kB is noisy for hotel images)
    chunkSizeWarningLimit: 700,
  },

  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
