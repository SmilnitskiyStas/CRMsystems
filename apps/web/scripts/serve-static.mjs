import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryArg = process.argv[2] ?? "out";
const port = Number(process.argv[3] ?? process.env.PORT ?? 3000);
const rootDir = path.resolve(__dirname, "..", directoryArg);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
};

function getContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return contentTypes[ext] ?? "application/octet-stream";
}

async function resolveFilePath(requestPath) {
  const normalizedPath = decodeURIComponent(requestPath.split("?")[0]);
  const safePath = normalizedPath.replace(/^\/+/, "");
  const absolutePath = path.resolve(rootDir, safePath);

  if (!absolutePath.startsWith(rootDir)) {
    return null;
  }

  const candidates = [
    absolutePath,
    path.join(absolutePath, "index.html"),
    `${absolutePath}.html`,
  ];

  for (const candidate of candidates) {
    try {
      const fileStat = await stat(candidate);
      if (fileStat.isFile()) {
        return candidate;
      }
    } catch {
      // keep checking candidates
    }
  }

  return null;
}

const server = createServer(async (request, response) => {
  const requestPath = request.url ?? "/";
  const targetFile = await resolveFilePath(requestPath === "/" ? "/index.html" : requestPath);

  if (!targetFile) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("404 Not Found");
    return;
  }

  try {
    const file = await readFile(targetFile);
    response.writeHead(200, { "Content-Type": getContentType(targetFile) });
    response.end(file);
  } catch {
    response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("500 Internal Server Error");
  }
});

server.listen(port, () => {
  console.log(`Static preview running at http://localhost:${port}`);
  console.log(`Serving directory: ${rootDir}`);
});
