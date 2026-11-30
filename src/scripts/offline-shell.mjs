import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";

export default function offlineShell() {
  return {
    name: "stezka-offline-shell",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const shell = "/offline/index.html";
        const fallback = "/offline-fallback.html";
        const assets = new Set([
          shell,
          "/manifest.webmanifest",
          "/favicon.svg",
          "/icons/icon-192.png",
          "/icons/icon-512.png",
        ]);
        const buildAssets = new Set(await readdir(new URL("_astro/", dir)));
        const hash = createHash("sha256");
        hash.update(await readFile(new URL(fallback.slice(1), dir)));

        // Follow Astro's generated asset URLs and bundled relative imports.
        for (const asset of assets) {
          const contents = await readFile(new URL(asset.slice(1), dir));
          hash.update(asset).update(contents);
          if (!/\.(html|js|css)$/.test(asset)) continue;
          const references = contents.toString().matchAll(/(?:\/_astro\/|\.\/)([\w.-]+)/g);
          for (const [, name] of references) {
            if (buildAssets.has(name)) assets.add(`/_astro/${name}`);
          }
        }

        const workerUrl = new URL("sw.js", dir);
        const source = await readFile(workerUrl, "utf8");
        const version = hash.update(source).digest("hex").slice(0, 16);
        await writeFile(workerUrl, source.replace(
          "null /* OFFLINE_BUILD */",
          JSON.stringify({ version, assets: [...assets], shell, fallback }),
        ));
      },
    },
  };
}
