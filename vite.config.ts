import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, Plugin } from "vite";

function apiFallbackPlugin(): Plugin {
  return {
    name: "api-dev-fallback",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === "/api/ask" && req.method === "POST") {
          let body = "";
          req.on("data", chunk => {
            body += chunk;
          });
          req.on("end", async () => {
            try {
              const { message } = JSON.parse(body || "{}");
              const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

              if (!apiKey) {
                res.statusCode = 501;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({
                    ok: false,
                    offline: true,
                    error: "Gemini API key not configured in local environment. Showing deterministic tour.",
                  })
                );
                return;
              }

              const prompt = `You are Sanjay Aanand's AI portfolio assistant. Answer questions concisely based on his portfolio (AI research engineering on CoRD-Net with OAI dataset and DRPNet, privacy-preserving federated learning on SDFL with temporal key destruction, semantic matching engine with pgvector and MismatchGuard, Concord approval workflow with >$50k escalation). Question: ${message}`;
              const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

              const apiRes = await fetch(geminiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  contents: [{ role: "user", parts: [{ text: prompt }] }],
                  generationConfig: { maxOutputTokens: 300, temperature: 0.2 },
                }),
              });

              if (!apiRes.ok) {
                res.statusCode = 502;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ ok: false, error: "Model request failed." }));
                return;
              }

              const data = (await apiRes.json()) as any;
              const answer =
                data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
                "I couldn't generate an answer from the portfolio content.";

              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true, answer }));
            } catch (e) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: false, error: "Internal dev server error." }));
            }
          });
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiFallbackPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    allowedHosts: ["localhost", "127.0.0.1"],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
