import { createReadStream } from "node:fs";
import { access, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const output = new URL("../../.vercel/output/", import.meta.url);
const entry = new URL("functions/_render.func/dist/server/entry.mjs", output);
try {
  await access(entry);
} catch {
  console.error("Run npm run build before starting the preview.");
  process.exit(1);
}

const { default: render } = await import(entry.href);
const root = resolve(fileURLToPath(new URL("static/", output)));
const contentTypes = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    if (request.method === "GET" || request.method === "HEAD") {
      let file = resolve(root, "." + pathname);
      if (file === root || file.startsWith(root + sep)) {
        let info = await stat(file).catch(() => null);
        if (info?.isDirectory()) {
          file = resolve(file, "index.html");
          info = await stat(file).catch(() => null);
        }
        if (info?.isFile()) {
          response.setHeader("Content-Type", contentTypes[extname(file)] ?? "application/octet-stream");
          response.setHeader("Content-Length", info.size);
          if (pathname === "/sw.js") response.setHeader("Cache-Control", "no-cache");
          if (request.method === "HEAD") response.end();
          else createReadStream(file).on("error", () => response.destroy()).pipe(response);
          return;
        }
      }
    }
    await render(request, response);
  } catch (error) {
    console.error(error);
    if (response.headersSent) response.destroy();
    else response.writeHead(500).end("Preview request failed.");
  }
});

server.listen(Number(process.env.PORT ?? 4321), "127.0.0.1", () => {
  console.log(`Preview ready at http://127.0.0.1:${server.address().port}`);
});
