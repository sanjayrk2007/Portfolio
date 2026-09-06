// STYLE NOTE: Editorial Systems — case studies read as compact technical essays with evidence, limits, and clear escape routes.
import { ProjectVisual } from "@/components/ProjectVisual";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { projects } from "@/lib/projects";
import { ArrowUpRight, Github } from "lucide-react";
import { Link, useRoute } from "wouter";

export default function ProjectDetail() {
  const [, params] = useRoute("/work/:slug");
  const project = projects.find(item => item.slug === params?.slug);

  usePageMeta(
    project ? `${project.title} — Sanjay Aanand` : "Page not found — Sanjay Aanand",
    project ? `${project.category}: ${project.short}` : "That page does not exist."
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
            <p className="case-lede">The case study you followed may have been renamed or moved. The selected work is listed below.</p>
            <nav className="notfound-links" aria-label="Selected work">
              {projects.map(item => (
                <Link key={item.slug} href={`/work/${item.slug}`}>
                  {item.number} {item.title} <ArrowUpRight size={15} />
                </Link>
              ))}
            </nav>
            <Link className="text-link" href="/">
              Back to the homepage <ArrowUpRight size={15} />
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
        <div className="case-kicker">
          <span>{project.number}</span>
          <span>{project.category}</span>
          <span>case study / ongoing work</span>
        </div>
        <h1>{project.title}</h1>
        <p className="case-lede">{project.description}</p>
        <div className="case-meta">
          <div>
            <span>Technologies</span>
            <strong>{project.technologies.join(" · ")}</strong>
          </div>
          <a href={project.github} target="_blank" rel="noreferrer">
            View repository <Github size={15} />
          </a>
        </div>
        <ProjectVisual kind={project.visual} />

        <div className="case-content">
          <aside>
            <p className="eyebrow">IN THIS STUDY</p>
            {project.sections.map(section => (
              <a key={section.label} href={`#${section.label.toLowerCase().replace(/\s+/g, "-")}`}>
                {section.label}
              </a>
            ))}
            <a href={`#${project.slug}-evidence`}>Evidence</a>
            <a href="#next">Next</a>
          </aside>
          <div className="case-copy">
            {project.sections.map(section => (
              <section key={section.heading} id={section.label.toLowerCase().replace(/\s+/g, "-")}>
                <p className="eyebrow">{section.heading}</p>
                <p>{section.body}</p>
              </section>
            ))}
            <section className="case-evidence" id={`${project.slug}-evidence`}>
              <span className="evidence-tick" />
              <div>
                <p className="eyebrow">EVIDENCE NOTE</p>
                <p>{project.evidence}</p>
              </div>
            </section>
            <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">
              Open the repository <ArrowUpRight size={16} />
            </a>
            <section className="case-next" id="next">
              <p className="eyebrow">CONTINUE</p>
              <div>
                <Link href={`/work/${prev.slug}`}>
                  <small>Previous</small>
                  {prev.number} {prev.title}
                </Link>
                <Link href={`/work/${next.slug}`}>
                  <small>Next</small>
                  {next.number} {next.title}
                </Link>
              </div>
            </section>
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