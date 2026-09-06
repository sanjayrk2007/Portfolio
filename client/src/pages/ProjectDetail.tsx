// STYLE NOTE: Editorial Systems — case studies read as compact technical essays with evidence, limits, and clear escape routes.
import { ProjectVisual } from "@/components/ProjectVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { projects } from "@/lib/projects";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { Link, useRoute } from "wouter";

export default function ProjectDetail() {
  const [, params] = useRoute("/work/:slug");
  const project = projects.find(item => item.slug === params?.slug);

  usePageMeta(
    project ? `${project.title} — AI Systems Case Study — Sanjay Aanand` : "Case study not found — Sanjay Aanand",
    project
      ? `${project.category}: ${project.short} Technical architecture, evaluation results, and implementation decisions.`
      : "The requested case study could not be found."
  );

  if (!project) {
    return (
      <div className="site-shell">
        <SiteHeader />
        <main className="case-page container">
          <div className="notfound-inner">
            <p className="eyebrow">404 / NOT FOUND</p>
            <h1>
              This study
              <br />
              <em>doesn’t exist.</em>
            </h1>
            <p className="case-lede">
              The case study you followed may have been renamed or moved. The selected projects are listed below.
            </p>
            <nav className="notfound-links" aria-label="Available case studies">
              {projects.map(item => (
                <Link key={item.slug} href={`/work/${item.slug}`}>
                  {item.number} {item.title} <ArrowUpRight size={15} />
                </Link>
              ))}
            </nav>
            <Link className="text-link" href="/">
              <ArrowLeft size={15} /> Back to the homepage
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const currentIndex = projects.findIndex(item => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const prev = projects[(currentIndex - 1 + projects.length) % projects.length];

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="case-page container">
        <div className="case-nav-breadcrumb">
          <Link href="/#work" className="case-back-link">
            <ArrowLeft size={14} /> Back to selected work
          </Link>
        </div>

        <header className="case-header">
          <div className="case-kicker">
            <span className="case-kicker-num">{project.number}</span>
            <span className="case-kicker-sep">/</span>
            <span className="case-kicker-cat">{project.category}</span>
            <span className="case-kicker-badge">CASE STUDY / SYSTEM REVIEW</span>
          </div>

          <h1>{project.title}</h1>
          <p className="case-lede">{project.description}</p>

          <div className="case-meta">
            <div className="case-meta-tags">
              <span>Technologies</span>
              <strong>{project.technologies.join(" · ")}</strong>
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="button button-outline case-repo-btn"
            >
              <Github size={15} /> View GitHub repository <ArrowUpRight size={14} />
            </a>
          </div>
        </header>

        {/* DETAILED TECHNICAL DIAGRAM */}
        <section className="case-diagram-section" aria-label="Technical architecture diagram">
          <ProjectVisual kind={project.visual} />
        </section>

        {/* CASE STUDY CONTENT BODY */}
        <div className="case-content">
          <aside className="case-sidebar" aria-label="Table of contents">
            <p className="eyebrow">IN THIS STUDY</p>
            <nav className="case-toc">
              {project.sections.map(section => (
                <a key={section.label} href={`#${section.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  {section.label}
                </a>
              ))}
              <a href="#evidence-summary">Evidence & Tooling</a>
              <a href="#repository-source">Source Repository</a>
              <a href="#next-project">Next Project</a>
            </nav>
          </aside>

          <div className="case-copy">
            {project.sections.map(section => (
              <section
                key={section.heading}
                id={section.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                className="case-section-block"
              >
                <p className="eyebrow">{section.heading}</p>
                <p>{section.body}</p>
              </section>
            ))}

            <section className="case-evidence" id="evidence-summary">
              <span className="evidence-tick" aria-hidden="true" />
              <div>
                <p className="eyebrow">EVIDENCE SUMMARY</p>
                <p>{project.evidence}</p>
              </div>
            </section>

            <div className="case-action-row" id="repository-source">
              <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> Open repository on GitHub <ArrowUpRight size={15} />
              </a>
            </div>

            {/* PREV / NEXT NAVIGATION */}
            <nav className="case-next" id="next-project" aria-label="Project pagination">
              <p className="eyebrow">EXPLORE OTHER WORK</p>
              <div className="case-next-grid">
                <Link href={`/work/${prev.slug}`} className="case-prev-link">
                  <small className="nav-direction"><ChevronLeft size={13} /> Previous Project</small>
                  <span className="nav-title">{prev.number} {prev.title}</span>
                </Link>
                <Link href={`/work/${next.slug}`} className="case-next-link">
                  <small className="nav-direction">Next Project <ChevronRight size={13} /></small>
                  <span className="nav-title">{next.number} {next.title}</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </main>

      <footer className="site-footer compact-footer container">
        <span>© 2026 Sanjay Aanand. Still building.</span>
        <Link href="/#work">
          Back to selected work <ArrowUpRight size={15} />
        </Link>
      </footer>
    </div>
  );
}