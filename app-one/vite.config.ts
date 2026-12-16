import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Exposes this app to the shell (host). Standalone mode keeps working.
    federation({
      name: "app_one",
      filename: "remoteEntry.js",
      exposes: {
        "./RemoteApp": "./src/remote/remote-app.tsx",
        "./nav": "./src/nav.tsx",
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
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    cors: true,
    origin: "http://localhost:5173",
  },
  build: {
    target: "chrome89",
  },
});
