import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.cwd());
const preferredPort = Number(process.env.PORT || 4173);
const host = process.env.HOST || (process.env.PORT ? "0.0.0.0" : "127.0.0.1");
const maxPortAttempts = process.env.PORT ? 1 : 20;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp"
};

function resolveRequestPath(url, port) {
  const requestPath = decodeURIComponent(new URL(url, `http://${host}:${port}`).pathname);
  const normalizedPath = normalize(requestPath === "/" ? "/trust-matrix-challenge.html" : requestPath);
  const absolutePath = resolve(join(root, normalizedPath));

  if (absolutePath !== root && !absolutePath.startsWith(`${root}${sep}`)) {
    return null;
  }

  if (existsSync(absolutePath) && statSync(absolutePath).isDirectory()) {
    return join(absolutePath, "trust-matrix-challenge.html");
  }

  return absolutePath;
}

const server = createServer((request, response) => {
  const address = server.address();
  const filePath = resolveRequestPath(request.url, address?.port || preferredPort);

  if (!filePath || !existsSync(filePath) || !statSync(filePath).isFile()) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "cache-control": "no-store",
    "content-type": mimeTypes[extname(filePath)] || "application/octet-stream"
  });
  createReadStream(filePath).pipe(response);
});

function listen(port, attemptsRemaining) {
  server.removeAllListeners("error");
  server.removeAllListeners("listening");

  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsRemaining > 1) {
      listen(port + 1, attemptsRemaining - 1);
      return;
    }

    console.error(error);
    process.exit(1);
  });

  server.once("listening", () => {
    server.removeAllListeners("error");
    const address = server.address();
    const resolvedPort = typeof address === "object" && address ? address.port : port;
    const displayHost = host === "0.0.0.0" ? "127.0.0.1" : host;
    console.log(`Preview running at http://${displayHost}:${resolvedPort}/trust-matrix-challenge.html`);
  });

  server.listen(port, host);
}

listen(preferredPort, maxPortAttempts);
