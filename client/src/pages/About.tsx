// STYLE NOTE: Editorial Systems — the about page is personal through process and evidence, not a generic résumé list.
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ArrowUpRight, Cpu, Database, Lock, Workflow } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  usePageMeta(
    "How Sanjay Aanand builds — AI + Software Engineering",
    "Sanjay Aanand's builder journey: understand, explore, build, break, evaluate, improve, ship — turning research concepts into reliable software."
  );

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="about-page container">
        <header className="about-hero">
          <p className="eyebrow">ABOUT / HOW I BUILD</p>
          <h1>The interesting part is usually where the system stops behaving.</h1>
          <p className="case-lede">
            I build at the intersection of AI experimentation and software engineering — where an idea has to survive
            real data distributions, interfaces, edge cases, evaluation bounds, and the reality of production.
          </p>
        </header>

        <div className="about-grid">
          <aside className="about-rail">
            <span className="vertical-mark" aria-hidden="true">
              S / A
            </span>
            <p className="eyebrow">BUILDER JOURNEY</p>
          </aside>

          <div className="about-copy">
            <section className="about-section-narrative">
              <p>
                I started with foundational machine learning: understanding messy data, seeing how feature
                transformations shift decision boundaries, and implementing gradient descent from first principles to
                understand what a model can and cannot explain.
              </p>
              <p>
                From there, the work naturally moved toward complete systems — building APIs, vector retrieval layers,
                ephemeral cryptographic boundaries, background worker queues, and verifiable audit trails. A model in
                isolation is only a component; the surrounding system is what makes it reliable.
              </p>
              <p>
                Today I’m most focused on the connective tissue between research prototypes and dependable software:
                How do we verify ablation integrity before burning compute? How do we build temporal privacy bounds into
                federated training? How do we prevent semantic hallucinations with deterministic guardrails?
              </p>
            </section>

            {/* PROCESS PROGRESSION WITH SEMANTIC COBALT / ORANGE SIGNALS */}
            <div className="process-line" aria-label="Development lifecycle stages">
              <div className="process-step">
                <b>01</b>
                <span>Understand</span>
                <small>Domain constraints</small>
              </div>
              <div className="process-step">
                <b>02</b>
                <span>Explore</span>
                <small>Data & priors</small>
              </div>
              <div className="process-step">
                <b>03</b>
                <span>Build</span>
                <small>Unified backbone</small>
              </div>
              <div className="process-step step-break">
                <b>04</b>
                <span className="highlight-orange">Break</span>
                <small>Edge cases & noise</small>
              </div>
              <div className="process-step step-eval">
                <b>05</b>
                <span className="highlight-orange">Evaluate</span>
                <small>Ablations & metrics</small>
              </div>
              <div className="process-step">
                <b>06</b>
                <span>Improve</span>
                <small>Safe iteration</small>
              </div>
              <div className="process-step">
                <b>07</b>
                <span>Ship</span>
                <small>Tested system</small>
              </div>
            </div>

            {/* PRACTICAL TOOLKIT */}
            <section className="about-toolkit-section">
              <p className="eyebrow">ENGINEERING TOOLKIT & DEPTH</p>
              <div className="toolkit-grid">
                <div className="toolkit-card">
                  <div className="toolkit-head">
                    <Cpu size={15} />
                    <strong>AI & Research Engineering</strong>
                  </div>
                  <p>PyTorch, Torchvision, ConvNeXt, ResUNet++, Scikit-learn, Ablation design, Loss formulation, Metrics evaluation</p>
                </div>
                <div className="toolkit-card">
                  <div className="toolkit-head">
                    <Lock size={15} />
                    <strong>Privacy & Federated ML</strong>
                  </div>
                  <p>Flower, Ray, Opacus (DP-SGD), AES-GCM cryptography, Ephemeral key zeroing, PHI sanitization gates</p>
                </div>
                <div className="toolkit-card">
                  <div className="toolkit-head">
                    <Database size={15} />
                    <strong>Applied AI & Vector Infra</strong>
                  </div>
                  <p>PostgreSQL, pgvector, Gemini Vision/Embeddings, LangGraph, ARQ / Redis queues, Fast cosine retrieval</p>
                </div>
                <div className="toolkit-card">
                  <div className="toolkit-head">
                    <Workflow size={15} />
                    <strong>Full-Stack & Systems</strong>
                  </div>
                  <p>FastAPI, Pydantic v2, React, TypeScript, Docker Compose, GitHub Actions CI, Clean architecture</p>
                </div>
              </div>
            </section>

            {/* EDUCATION */}
            <section className="about-card-section">
              <p className="eyebrow">EDUCATION</p>
              <p>
                <strong>B.Tech in Computer Science and Engineering</strong> — VIT Chennai (2022–2026).
                <br />
                <span className="text-muted">
                  Focusing on machine learning, distributed systems, and computer vision. Detailed academic records and
                  coursework are available on the resume.
                </span>
              </p>
            </section>

            {/* CURRENT FOCUS */}
            <section className="about-card-section">
              <p className="eyebrow">CURRENT FOCUS</p>
              <p>
                AI systems with strong evaluation loops, multimodal vision-language architectures, privacy-preserving
                distributed learning, and developer tooling that makes complex system behavior transparent.
              </p>
            </section>

            {/* INTERESTS */}
            <section className="about-card-section">
              <p className="eyebrow">INTERESTS</p>
              <p>
                Medical imaging benchmarks, empirical failure analysis, deterministic guardrails for generative models,
                and high-fidelity data visualizations.
              </p>
            </section>

            <div className="about-cta-row">
              <a className="button button-primary" href="https://github.com/sanjayrk2007" target="_blank" rel="noreferrer">
                Explore source code on GitHub <ArrowUpRight size={15} />
              </a>
              <Link className="text-link" href="/#work">
                Return to selected work <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="site-footer compact-footer container">
        <span>© 2026 Sanjay Aanand. Still building.</span>
        <Link href="/">
          Back to selected work <ArrowUpRight size={15} />
        </Link>
      </footer>
    </div>
  );
}