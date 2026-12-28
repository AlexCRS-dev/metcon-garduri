import { defineConfig } from "vite";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";
const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url)));
const m = f => fileURLToPath(new URL("./test/mock/" + f, import.meta.url));
// `vite build --mode mock` = sincronizare simulată, pentru teste automate
export default defineConfig(({ mode }) => ({
  base: "./",
  define: { __APP_VERSION__: JSON.stringify(pkg.version), __NATIVE_VERSION__: JSON.stringify(pkg.nativeVersion || 1) },
  build: { outDir: mode === "mock" ? "dist-mock" : "dist", emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  resolve: mode === "mock" ? { alias: { "firebase/app": m("app.js"), "firebase/auth": m("auth.js"), "firebase/firestore": m("firestore.js"), "@capacitor-firebase/authentication": m("fbauth.js") } } : {},
}));
