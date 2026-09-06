// STYLE NOTE: Editorial Systems — proof-first homepage with Warm Ivory + Cobalt + Restrained Orange palette.
import { AskPanel } from "@/components/AskPanel";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { otherWork, projects } from "@/lib/projects";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  usePageMeta(
    "Sanjay Aanand — AI + Software Engineering",
    "I build and evaluate AI systems that solve real problems — across research engineering, privacy-aware machine learning, applied AI infrastructure, and full-stack software."
  );

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        {/* HERO SECTION */}
        <section className="hero container" id="top">
          <div className="hero-copy">
            <p className="eyebrow">AI + SOFTWARE ENGINEERING / 2026</p>
            <h1>
              I build and evaluate <span>AI systems</span> that solve real problems.
            </h1>
            <p className="hero-lede">
              I work across experimentation, model design, evaluation, and production software — turning ambiguous
              technical problems into systems that can be understood, tested, improved, and shipped.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={16} />
              </a>
              <a
                className="button button-outline"
                href="https://github.com/sanjayrk2007"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} /> GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div
            className="hero-art"
            role="region"
            aria-label="Technical philosophy: Research, Experimentation, Evaluation, Iteration"
          >
            <div className="signal-label">
              <span className="blue-dot" aria-hidden="true" />
              SYSTEM ITERATION LOOP
            </div>

            <div className="hero-loop-diagram" aria-hidden="true">
              <div className="loop-step">
                <span className="loop-num">01</span>
                <b>Research</b>
                <small>Hypothesis & architecture</small>
              </div>
              <div className="loop-connector">↓</div>
              <div className="loop-step">
                <span className="loop-num">02</span>
                <b>Experiment</b>
                <small>Ablations & configs</small>
              </div>
              <div className="loop-connector">↓</div>
              <div className="loop-step active-eval">
                <span className="loop-num">03</span>
                <b>Evaluate</b>
                <span className="eval-signal-tag">Iteration signal</span>
              </div>
              <div className="loop-connector">↓</div>
              <div className="loop-step">
                <span className="loop-num">04</span>
                <b>Ship & Iterate</b>
                <small>Production software</small>
              </div>
            </div>

            <div className="hero-note">
              <strong>01—08</strong>
              <span>projects across research, privacy systems, applied AI, and dependable software</span>
            </div>
          </div>
        </section>

        {/* PROOF STRIP */}
        <section className="proof-strip container" aria-label="Key highlights">
          <div>
            <span className="proof-number">04</span>
            <span>featured systems</span>
          </div>
          <div>
            <span className="proof-number">08</span>
            <span>repositories verified</span>
          </div>
          <div>
            <span className="proof-number">100%</span>
            <span>grounded in inspectable code</span>
          </div>
        </section>

        {/* FEATURED WORK (01-04) */}
        <section className="work-section container" id="work">
          <div className="section-intro">
            <p className="eyebrow">SELECTED WORK / 01—04</p>
            <h2>
              The work is the
              <br />
              <em>argument.</em>
            </h2>
            <p>
              Four systems demonstrating research depth, privacy infrastructure, applied vision and language systems,
              and dependable workflow software.
            </p>
          </div>

          <div className="project-rows">
            {projects.map((project, index) => (
              <article
                className={`project-row ${index % 2 === 1 ? "reverse" : ""}`}
                key={project.slug}
                id={`project-${project.slug}`}
              >
                <div className="project-index" aria-hidden="true">
                  {project.number}
                </div>
                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-short">{project.short}</p>
                  <div className="tag-list" aria-label="Key technologies">
                    {project.technologies.slice(0, 4).map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-evidence">
                    <span className="evidence-tick" aria-hidden="true" />
                    <span>{project.evidence}</span>
                  </div>
                  <div className="project-links">
                    <Link className="case-link" href={`/work/${project.slug}`}>
                      Read the case study <ArrowUpRight size={15} />
                    </Link>
                    <a
                      className="repo-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} repository on GitHub`}
                    >
                      <Github size={14} /> Repository
                    </a>
                  </div>
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  className="project-art-link"
                  aria-label={`View technical diagram and case study for ${project.title}`}
                >
                  <ProjectVisual kind={project.visual} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* OTHER WORK (05-08) */}
        <section className="other-section container" id="other-work">
          <div className="section-intro compact">
            <p className="eyebrow">OTHER WORK / 05—08</p>
            <h2>
              Useful range,
              <br />
              <em>without the noise.</em>
            </h2>
            <p className="other-lede">
              Practical applied systems, automations, and foundational ML implementations across the stack.
            </p>
          </div>
          <div className="other-list" role="list">
            {otherWork.map((item, index) => (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="other-item"
                key={item.title}
                role="listitem"
              >
                <span className="other-num" aria-hidden="true">
                  0{index + 5}
                </span>
                <span className="other-content">
                  <strong>{item.title}</strong>
                  <small>
                    <span className="other-tag">{item.tag}</span> · {item.note}
                  </small>
                </span>
                <ArrowUpRight size={17} className="other-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT TEASER BAND */}
        <section className="about-band container" id="about">
          <div className="about-label">
            <p className="eyebrow">A NOTE ON PRACTICE</p>
            <span className="vertical-mark" aria-hidden="true">
              S / A
            </span>
          </div>
          <div className="about-band-content">
            <h2 className="process-headline">
              Understand → Explore → Build → <span className="highlight-orange">Break</span> → <span className="highlight-orange">Evaluate</span> → Improve → Ship.
            </h2>
            <p>
              I started by learning through smaller predictive systems and interfaces. The work has gradually moved
              toward systems where model quality, security, orchestration, and user workflow all matter at once. I like
              the point where a paper idea becomes a testable implementation — and the failures become useful.
            </p>
            <Link className="text-link" href="/about">
              More about how I build <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer container" id="contact">
        <div className="footer-left">
          <p className="eyebrow">OPEN TO GOOD PROBLEMS</p>
          <h2>
            Let’s make the
            <br />
            <em>system legible.</em>
          </h2>
          <p className="footer-subtext">
            Looking for opportunities in AI engineering, research engineering, and dependable software systems.
          </p>
        </div>

        <div className="footer-right">
          <a
            className="button button-primary"
            href="https://www.linkedin.com/in/sanjay-rk-979613241/"
            target="_blank"
            rel="noreferrer"
          >
            Start a conversation <ArrowUpRight size={16} />
          </a>

          <div className="footer-links" aria-label="Social and professional links">
            <a
              href="https://github.com/sanjayrk2007"
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sanjay-rk-979613241/"
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <span className="footer-link-muted">Email · LeetCode · Resume on request</span>
          </div>

          <AskPanel />

          <a
            className="flyrank-badge"
            href="https://internship.flyrank.ai/verify"
            target="_blank"
            rel="noreferrer"
            aria-label="Verify FlyRank graduate credential"
          >
            <span className="flyrank-title">FlyRank graduate badge</span>
            <ArrowUpRight size={13} aria-hidden="true" />
            <small>Verify credential</small>
          </a>
        </div>

        <small className="copyright">
          © 2026 Sanjay Aanand. Still building. Built with attention to the evidence.
        </small>
      </footer>
    </div>
  );
}