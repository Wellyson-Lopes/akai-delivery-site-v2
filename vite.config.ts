import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base "./" permite publicar o dist em qualquer pasta
// clipes finais que existem: o site só procura esses, sem pedir arquivo que não está lá
const pasta = path.resolve(import.meta.dirname, "./public/midia/filme");
const clipes = existsSync(pasta) ? readdirSync(pasta).filter((f) => f.endsWith(".mp4")) : [];

export default defineConfig({
  base: "./",
  define: { __CLIPES__: JSON.stringify(clipes) },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
