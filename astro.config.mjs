// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import offlineShell from "./src/scripts/offline-shell.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://orlicke-hory-stezka.vercel.app/", // Replace with your actual Vercel domain
  integrations: [react(), offlineShell()],
  output: "server",
  adapter: vercel(),
  vite: {
    plugins: [{
      name: "bundle-markdown-sanitizer",
      config(_, { command }) {
        if (command === "build") {
          // Resolve the sanitizer's CommonJS-to-ESM imports at build time.
          return { ssr: { noExternal: ["sanitize-html", "htmlparser2", "is-plain-object"] } };
        }
      },
    }],
  },
});
