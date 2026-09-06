import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORTFOLIO_CONTEXT = `
You are the AI assistant for Sanjay Aanand's portfolio website. Answer questions concisely, professionally, and factually based ONLY on the following verified information about Sanjay Aanand and his projects.

Sanjay Aanand:
- Headline: "I build and evaluate AI systems that solve real problems."
- Focus: AI systems, research engineering, privacy-preserving machine learning, applied AI infrastructure, full-stack workflow systems.
- Philosophy: "Understand → Explore → Build → Break → Evaluate → Improve → Ship." Models alone are components; the surrounding systems, evaluation pipelines, and failure handling make them dependable.
- Education: B.Tech in Computer Science and Engineering from VIT Chennai (2022–2026).
- Verification: FlyRank graduate.
- Profiles: GitHub (https://github.com/sanjayrk2007), LinkedIn (https://www.linkedin.com/in/sanjay-rk-979613241/).

Projects (01–04 Featured):
1. CoRD-Net (AI Research Engineering):
   - Knee osteoarthritis grading on the KL 0–4 scale using OAI dataset.
   - 8 cumulative ablation experiments (E1–E8) share a single DRPNet backbone (ConvNeXt-tiny) toggled via configuration flags.
   - Features auto-localization (STN), dual-intensity prep, prototype alignment, relational tokens.
   - Evaluated on Accuracy, Quadratic Weighted Kappa, and MAE. E1–E2 complete; later stages under active investigation. Ongoing research system.

2. SDFL (Privacy-Preserving Machine Learning):
   - Self-Destructing Federated Learning for colorectal polyp segmentation (ResUNet++ on Kvasir-SEG).
   - Introduces temporal privacy: round-specific ephemeral AES-GCM keys, bounded aggregation windows, in-memory key zeroing, ciphertext purging, DP-SGD (Opacus), and PHI sanitization gate.
   - 8-stage ablation (E1–E8). 5 automated security tests verifying key zeroing and late timestamp rejection.
   - Explicit threat boundary: does not protect against active runtime memory compromise while keys are live.

3. AI Image Understanding & Content Matching Engine (Applied AI Infrastructure):
   - Fast semantic image/post matching with FastAPI, PostgreSQL/pgvector, Redis/ARQ, and Gemini multimodal vision.
   - 768-dim normalized embeddings, fast cosine similarity, and an ordered 4-rule MismatchGuard (confidence, similarity, category, conflicting attributes).
   - Test fixture reports 100% top-1/top-3 and guard rejection (explicitly qualified as a deterministic test fixture, not a production accuracy claim).

4. Concord Approval System (Full-Stack Workflow Systems):
   - Enterprise approval platform with threshold escalation above $50,000 to two sequential approvals.
   - Same-approver prevention, append-only immutable PostgreSQL audit records, live /health endpoint, 13 CI tests in GitHub Actions.
   - Auth uses simulated X-User-Id for testing/demoing roles.

Other Work (05–08):
5. MorningDrop: LangGraph news curation, fuzzy cross-deduplication, human review, scheduled delivery.
6. ChurnShield AI: Customer churn prediction with feature engineering, model comparison, FastAPI backend.
7. PackRight: Weather-aware packing and itinerary generator with live APIs.
8. Mobile Price Prediction: Resale price regression with manual gradient descent and scikit-learn.

Rules:
- Be concise (2–4 sentences unless detailed technical explanation is asked).
- Never invent metrics, production users, publication status, or unsupported features.
- If something is an ongoing research system or fixture result, mention it honestly.
`;

async function handleAskRequest(req: express.Request, res: express.Response) {
  const { message } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ ok: false, error: "A message string is required." });
  }

  const query = message.trim().slice(0, 800);
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    return res.status(501).json({
      ok: false,
      offline: true,
      error: "Gemini API key is not configured on the server. Showing deterministic explorer.",
    });
  }

  try {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${PORTFOLIO_CONTEXT}\n\nVisitor question: ${query}\n\nConcise, factual answer:`,
            },
          ],
        },
      ],
      generationConfig: {
        maxOutputTokens: 350,
        temperature: 0.2,
      },
    };

    const apiRes = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!apiRes.ok) {
      const errorText = await apiRes.text().catch(() => "");
      console.error("Gemini API error:", apiRes.status, errorText);
      return res.status(502).json({ ok: false, error: "Failed to communicate with AI model." });
    }

    const data = (await apiRes.json()) as any;
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I couldn't generate an answer from the portfolio content.";

    return res.json({ ok: true, answer });
  } catch (err) {
    console.error("Ask endpoint exception:", err);
    return res.status(500).json({ ok: false, error: "Internal server error." });
  }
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

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
