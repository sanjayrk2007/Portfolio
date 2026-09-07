import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { resolveAsk } from "../shared/ask";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function handleAskRequest(req: express.Request, res: express.Response) {
  const result = await resolveAsk(req.body);

  res.status(result.ok ? 200 : result.status);
  res.setHeader("Content-Type", "application/json");

  if (result.ok) {
    res.end(JSON.stringify({ ok: true, answer: result.answer }));
    return;
  }

  res.end(
    JSON.stringify({
      ok: false,
      error: result.error,
      ...(result.offline ? { offline: true } : {}),
    })
  );
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json({ limit: "100kb" }));

  // API routes
  app.post("/api/ask", handleAskRequest);

  // Health endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all remaining routes.
  // /api/* routes are registered above and are never intercepted by this fallback.
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);