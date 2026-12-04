import { defineConfig } from "vite";
import { fileURLToPath } from "url";
const m = f => fileURLToPath(new URL("./test/mock/" + f, import.meta.url));
// `vite build --mode mock` = sincronizare simulată, pentru teste automate
export default defineConfig(({ mode }) => ({
  base: "./",
  build: { outDir: mode === "mock" ? "dist-mock" : "dist", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  resolve: mode === "mock" ? { alias: { "firebase/app": m("app.js"), "firebase/auth": m("auth.js"), "firebase/firestore": m("firestore.js") } } : {},
}));
