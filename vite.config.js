import {
  fileURLToPath,
  URL,
} from "node:url";

import {
  defineConfig,
} from "vite";

import react from "@vitejs/plugin-react";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@":
        fileURLToPath(
          new URL(
            "./src",
            import.meta.url
          )
        ),
    },
  },

  server: {
    host: true,
    port: 5173,
  },

  build: {
    sourcemap: false,

    cssCodeSplit: true,

    assetsInlineLimit:
      4096,

    chunkSizeWarningLimit:
      800,

    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": [
            "react",
            "react-dom",
            "react-router",
          ],

          "animation-vendor": [
            "gsap",
            "@gsap/react",
            "lenis",
          ],

          "icons-vendor": [
            "lucide-react",
          ],
        },
      },
    },
  },
});