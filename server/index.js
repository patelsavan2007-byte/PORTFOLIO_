import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import express from "express";
import { createApp } from "./api.js";
import { openInbox } from "./store.js";

const dev = process.argv.includes("--dev");
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
if (!dev && !existsSync("dist/index.html")) {
  console.error("Run npm run build before starting the production server.");
  process.exit(1);
}

const inbox = openInbox();
const app = createApp(inbox);
const httpServer = createServer(app);
if (dev) {
  const { createServer: createVite } = await import("vite");
  const vite = await createVite({
    server: { middlewareMode: true, ws: { server: httpServer } },
  });
  app.use(vite.middlewares);
} else {
  app.use((_req, res, next) => {
    res.set(
      "Content-Security-Policy",
      "default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
    );
    next();
  });
  app.use(express.static(resolve("dist")));
}
httpServer.listen(port, host, () =>
  console.log(
    "Portfolio running at http://" + host + ":" + httpServer.address().port,
  ),
);
httpServer.on("close", () => inbox.close());
