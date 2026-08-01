import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { compression } from "vite-plugin-compression2";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Pre-compress build output (gzip + brotli) so hosts like
    // Vercel/Netlify/Render can serve smaller payloads over the wire.
    compression({ algorithm: "gzip" }),
    compression({ algorithm: "brotliCompress", exclude: [/\.(gz)$/] }),
  ],
  build: {
    target: "es2018",
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    cssMinify: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        // Manual chunk splitting: vendor code separated from route code so
        // browsers cache React/Router independently of page-level changes,
        // and each route is only downloaded when the user visits it.
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
