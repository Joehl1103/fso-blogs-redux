import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path"

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
        },
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./testSetup.js",
    },
    resolve: {
        alias: {
            "react-router-dom": path.resolve(
                "node_modules/react-router/dist/development/index.mjs"
            ),
            "react-router": path.resolve(
                "node_modules/react-router/dist/development/index.mjs"
            ),
        }}
});
