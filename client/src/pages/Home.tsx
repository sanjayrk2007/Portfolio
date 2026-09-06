// STYLE NOTE: Editorial Systems — proof-first homepage with alternating project evidence bands.
import { AskPanel } from "@/components/AskPanel";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { otherWork, projects } from "@/lib/projects";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  usePageMeta();
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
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
              <a className="text-link" href="https://github.com/sanjayrk2007" target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract signal: research, experiment, evidence, iteration">
            <div className="signal-label">
              <span className="blue-dot" /> research → experiment → evidence → iteration
            </div>
            <div className="signal-grid">
              <span /><span /><span /><span /><span /><span /><span /><span /><span />
            </div>
            <div className="signal-line" />
            <div className="hero-note">
              <strong>01—08</strong>
              <span>projects across research, infrastructure, and applied software</span>
            </div>
          </div>
        </section>

        <section className="proof-strip container">
          <div>
            <span className="proof-number">04</span>
            <span>featured systems</span>
          </div>
          <div>
            <span className="proof-number">08</span>
            <span>projects reviewed</span>
          </div>
          <div>
            <span className="proof-number">∞</span>
            <span>questions still worth testing</span>
          </div>
        </section>

        <section className="work-section container" id="work">
          <div className="section-intro">
            <p className="eyebrow">SELECTED WORK / 01—04</p>
            <h2>
              The work is the
              <br />
              <em>argument.</em>
            </h2>
            <p>
              Four projects that show the range of the practice: research systems, privacy infrastructure, applied AI,
              and dependable workflow software.
            </p>
          </div>
          {projects.map((project, index) => (
            <article className={`project-row ${index % 2 ? "reverse" : ""}`} key={project.slug}>
              <div className="project-index">{project.number}</div>
              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-short">{project.short}</p>
                <div className="tag-list">
                  {project.technologies.slice(0, 4).map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-evidence">
                  <span className="evidence-tick" />
                  {project.evidence}
                </div>
                <Link className="case-link" href={`/work/${project.slug}`}>
                  Read the case study <ArrowUpRight size={15} />
                </Link>
              </div>
              <Link
                href={`/work/${project.slug}`}
                className="project-art-link"
                aria-label={`${project.title} case study`}
              >
                <ProjectVisual kind={project.visual} />
              </Link>
            </article>
          ))}
<section className="other-section container">
          <div className="section-intro compact">
            <p className="eyebrow">OTHER WORK / 05—08</p>
            <h2>
              Useful range,
              <br />
              <em>without the noise.</em>
            </h2>
          </div>
          <div className="other-list">
            {otherWork.map((item, index) => (
              <a href={item.href} target="_blank" rel="noreferrer" className="other-item" key={item.title}>
                <span className="other-num">0{index + 5}</span>
                <span>
                  <strong>{item.title}</strong>
                  <small>
                    {item.tag} · {item.note}
                  </small>
                </span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </section>

        <section className="about-band container" id="about">
          <div className="about-label">
            <p className="eyebrow">A NOTE ON PRACTICE</p>
            <span className="vertical-mark">S / A</span>
          </div>
          <div>
            <h2>Understand → Explore → Build → Break → Evaluate → Improve → Ship.</h2>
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
      <footer className="site-footer container" id="contact">
        <div>
          <p className="eyebrow">OPEN TO GOOD PROBLEMS</p>
          <h2>
            Let’s make the
            <br />
            <em>system legible.</em>
          </h2>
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
          <div className="footer-links">
            <a href="https://github.com/sanjayrk2007" target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/sanjay-rk-979613241/" target="_blank" rel="noreferrer">
              <Linkedin size={15} /> LinkedIn
            </a>
            <span className="footer-link-muted">Email · LeetCode · Resume on request</span>
          </div>
          <AskPanel />
          <a className="flyrank-badge" href="https://internship.flyrank.ai/verify" target="_blank" rel="noreferrer">
            FlyRank graduate badge <ArrowUpRight size={13} />
            <small>Verify credential</small>
          </a>
        </div>
        <small className="copyright">© 2026 Sanjay Aanand. Still building. Built with attention to the evidence.</small>
      </footer>
    </div>
  );
}
        </section>