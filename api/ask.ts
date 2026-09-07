/**
 * Vercel serverless function for POST /api/ask.
 *
 * Same contract as the previous Express route:
 *   - 200  { ok: true, answer }
 *   - 400  { ok: false, error }                       invalid/empty message
 *   - 501  { ok: false, offline: true, error }        Gemini key not configured
 *   - 502  { ok: false, error }                       upstream Gemini error
 *   - 500  { ok: false, error }                       unexpected server error
 *
 * The Gemini API key is read from server-side env vars only (GEMINI_API_KEY or
 * GOOGLE_API_KEY). It is never shipped to the browser.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { resolveAsk } from "../shared/ask";

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise(resolve => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer | string) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: false, error: "Method not allowed." }));
    return;
  }

  let body: unknown = {};
  try {
    body = JSON.parse(await readBody(req));
  } catch {
    body = {};
  }

  const result = await resolveAsk(body);

  res.statusCode = result.ok ? 200 : result.status;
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