import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";
import { resolve } from "path";

// Remote URLs. Override at build time for deployed environments, e.g.
//   VITE_APP_ONE_URL=https://app-one.example.com npm run build
const APP_ONE_URL = process.env.VITE_APP_ONE_URL ?? "http://localhost:5173";
const APP_TWO_URL = process.env.VITE_APP_TWO_URL ?? "http://localhost:5174";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "shell",
      remotes: {
        app_one: {
          type: "module",
          name: "app_one",
          entry: `${APP_ONE_URL}/remoteEntry.js`,
        },
        app_two: {
          type: "module",
          name: "app_two",
          entry: `${APP_TWO_URL}/remoteEntry.js`,
        },
      },
      dts: false,
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router-dom": { singleton: true },
        "@micro-fe/shared-ui": {
          singleton: true,
          version: "0.1.0",
          requiredVersion: false,
          import: "/src/shared-ui-entry.ts",
        },
      },
    }),
  ],
  resolve: {
    alias: { "@": resolve(__dirname, "./src") },
  },
  server: { port: 5170, strictPort: true },
  build: { target: "chrome89" },
});
