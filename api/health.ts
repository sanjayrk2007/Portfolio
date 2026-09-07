/**
 * Vercel serverless function for GET /api/health.
 * Lightweight liveness endpoint with no internal details exposed.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ ok: true, timestamp: new Date().toISOString() }));
}