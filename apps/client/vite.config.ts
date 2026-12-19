import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  server: {
    proxy: {
      "/v1/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  optimizeDeps: {
    exclude: ["@mock-api-builder/schema"],
  },
  build: {
    rollupOptions: {
      output: {
        // Pin json-edit-react to a stable chunk name for the size-limit budget.
        advancedChunks: {
          groups: [{ name: "json-editor", test: /[\\/]json-edit-react[\\/]/ }],
        },
      },
    },
  },
});
