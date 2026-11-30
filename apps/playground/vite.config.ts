import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, "index.html"),
        "web-components": resolve(root, "web-components.html"),
        react: resolve(root, "react.html"),
      },
    },
  },
});
