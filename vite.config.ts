import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import wasm from "vite-plugin-wasm";
import topLevelAwait from "vite-plugin-top-level-await";

// https://vitejs.dev/config/
export default defineConfig(({ mode }: any) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    topLevelAwait(),
    wasm(),
    react(),
    mode === "development" && componentTagger()
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
    },
  },
  optimizeDeps: {
    include: [
      "@fedimint/transport-web",
      "@fedimint/core",
      "@fedimint/fedimint-client-wasm-bundler",
    ],
  },
  ssr: {
    // Prevent externalizing Fedimint packages during SSR/build
    noExternal: [/@fedimint\/.*$/],
  },
  build: {
    target: "esnext",
    rollupOptions: {
      // Force ES module output format to avoid UMD/IIFE being selected by some plugins
      output: {
        format: "es" as any,
        // Optimize WASM asset handling
        assetFileNames: (assetInfo: any) => {
          const fileName = assetInfo.name || "";
          const info = fileName.split(".");
          let extType = info[info.length - 1];
          if (/png|jpe?g|gif|svg/.test(extType)) {
            extType = "images";
          } else if (/woff|woff2|ttf|otf|eot/.test(extType)) {
            extType = "fonts";
          } else if (/wasm/.test(extType)) {
            extType = "wasm";
          }
          return `assets/${extType}/[name]-[hash][extname]`;
        },
      },
      external: (id: any) => typeof id === 'string' && id.startsWith('/_fedimint/'),
    },
    chunkSizeWarningLimit: 10000,
    minify: "terser" as const,
    terserOptions: {
      compress: {
        passes: 1,
      },
    },
  },
}));
