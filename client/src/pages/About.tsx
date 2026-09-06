// STYLE NOTE: Editorial Systems — the about page is personal through process, not a second résumé.
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  usePageMeta(
    "How Sanjay Aanand builds — AI + Software Engineering",
    "Sanjay Aanand's builder journey: understand, explore, build, break, evaluate, improve, ship."
  );
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="about-page container">
        <div className="about-hero">
          <p className="eyebrow">ABOUT / HOW I BUILD</p>
          <h1>The interesting part is usually where the system stops behaving.</h1>
          <p className="case-lede">
            I build at the intersection of AI experimentation and software engineering — where an idea has to survive
            data, interfaces, edge cases, evaluation, and the reality of being used.
          </p>
        </div>
        <div className="about-grid">
          <aside>
            <span className="vertical-mark">S / A</span>
            <p className="eyebrow">BUILDER JOURNEY</p>
          </aside>
          <div className="about-copy">
            <p>
              I started with smaller machine learning projects: understanding messy data, learning how features change a
              prediction, and seeing what a model can and cannot explain. From there, the work moved toward full systems
              — APIs, databases, background jobs, privacy boundaries, workflows, and interfaces.
            </p>
            <p>
              Today I’m most interested in the connective tissue between a model and a useful product. How does an
              experiment become a dependable service? How do we know when a result is meaningful? What breaks when the
              inputs are ambiguous? And how can the system make those answers visible?
            </p>
            <div className="process-line">
              <div><b>01</b><span>Understand</span></div>
              <div><b>02</b><span>Explore</span></div>
              <div><b>03</b><span>Build</span></div>
              <div><b>04</b><span>Break</span></div>
              <div><b>05</b><span>Evaluate</span></div>
              <div><b>06</b><span>Improve</span></div>
              <div><b>07</b><span>Ship</span></div>
            </div>
            <section>
              <p className="eyebrow">EDUCATION</p>
              <p>
                B.Tech CSE student at VIT Chennai, building depth through project work across machine learning, backend
                systems, and applied AI. Academy details live in the résumé; here, the projects carry the detail.
              </p>
            </section>
            <section>
              <p className="eyebrow">CURRENT FOCUS</p>
              <p>
                AI systems with strong evaluation loops, applied vision and language workflows, privacy-aware
                infrastructure, and the engineering decisions that make a prototype easier to trust.
              </p>
            </section>
            <section>
              <p className="eyebrow">INTERESTS</p>
              <p>
                Model evaluation, computer vision, agentic workflows, privacy-aware machine learning, and interfaces
                that make technical behavior easier to inspect.
              </p>
            </section>
            <a className="text-link" href="https://github.com/sanjayrk2007" target="_blank" rel="noreferrer">
              See the code behind the work <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </main>
      <footer className="site-footer compact-footer container">
        <span>© 2026 Sanjay Aanand</span>
        <Link href="/">
          Back to selected work <ArrowUpRight size={15} />
        </Link>
      </footer>
    </div>
  );
}