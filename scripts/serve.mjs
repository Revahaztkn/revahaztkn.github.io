// Serves the built site from out/ the way GitHub Pages does. Usage: npm start -- -p 3000
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";

const root = resolve("out");
const flag = process.argv.indexOf("-p");
const port = flag > 0 ? Number(process.argv[flag + 1]) : 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".webp": "image/webp", ".woff2": "font/woff2",
};

createServer((request, response) => {
  const { pathname, search } = new URL(request.url, "http://localhost");
  let file;
  try {
    file = resolve(join(root, decodeURIComponent(pathname)));
  } catch {
    file = "";
  }
  const inside = file === root || file.startsWith(root + sep);
  if (inside && existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith("/")) return response.writeHead(301, { Location: `${pathname}/${search}` }).end();
    file = join(file, "index.html");
  }
  const found = inside && existsSync(file);
  if (!found) file = join(root, "404.html");
  response.writeHead(found ? 200 : 404, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(port, () => console.log(`http://localhost:${port}`));
