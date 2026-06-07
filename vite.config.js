import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [vue(), tailwindcss()],
    server: {
        host: "0.0.0.0",
        allowedHosts: ["tuftily-burghal-cythia.ngrok-free.dev"],
        proxy: {
            "/api": {
                target: "http://10.8.0.12:8000",
                changeOrigin: true,
            },
        },
    },
});
