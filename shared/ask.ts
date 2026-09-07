/**
 * Shared, server-side Ask My Portfolio logic.
 *
 * This module is imported only by server-side entry points:
 *   - server/index.ts (local Express server, `npm start`)
 *   - api/ask.ts       (Vercel serverless function)
 *
 * It NEVER runs in the browser. The Gemini API key is read from process
 * environment variables (GEMINI_API_KEY or GOOGLE_API_KEY) and is never
 * exposed to the frontend.
 */

export const PORTFOLIO_CONTEXT = `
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
- If the portfolio does not contain the information needed to answer, clearly state that the information is not available in the portfolio.
- If something is an ongoing research system or fixture result, mention it honestly.`;

export type AskSuccess = { ok: true; answer: string };
export type AskFailure = { ok: false; status: number; error: string; offline?: boolean };
export type AskResult = AskSuccess | AskFailure;
/**
 * Answer a visitor question using the Gemini API. Never throws: every failure
 * path returns a structured AskResult so the portfolio page can render a
 * controlled fallback (the deterministic tour) instead of crashing.
 */
export async function resolveAsk(body: unknown): Promise<AskResult> {
  const rawMessage =
    body && typeof body === "object" ? ((body as Record<string, unknown>).message ?? null) : null;
  if (typeof rawMessage !== "string" || rawMessage.trim() === "") {
    return { ok: false, status: 400, error: "A message string is required." };
  }

  const query = rawMessage.trim().slice(0, 800);
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    return {
      ok: false,
      status: 501,
      offline: true,
      error: "Gemini API key is not configured on the server. Showing the deterministic explorer.",
    };
  }

  try {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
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
      return { ok: false, status: 502, error: "Failed to communicate with AI model." };
    }

    const data = (await apiRes.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I couldn't generate an answer from the portfolio content.";

    return { ok: true, answer };
  } catch (err) {
    console.error("Ask endpoint exception:", err);
    return { ok: false, status: 500, error: "Internal server error." };
  }
}