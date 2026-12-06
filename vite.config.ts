import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base "./" عشان الموقع يشتغل من أي مسار (GitHub Pages وغيره)
export default defineConfig({ base: "./", plugins: [react()] });
