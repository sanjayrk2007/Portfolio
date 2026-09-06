import { SiteHeader } from "@/components/SiteHeader";
import { usePageMeta } from "@/hooks/usePageMeta";
import { projects } from "@/lib/projects";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  usePageMeta("Page not found — Sanjay Aanand", "That page does not exist.");

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="case-page container">
        <div className="notfound-inner">
          <p className="eyebrow">404 / NOT FOUND</p>
          <h1>
            This page
            <br />
            <em>doesn’t exist.</em>
          </h1>
          <p className="case-lede">
            The page you followed may have been renamed or moved. The selected work is listed below.
          </p>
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
      <footer className="site-footer compact-footer container">
        <span>© 2026 Sanjay Aanand</span>
        <Link href="/">
          Back to selected work <ArrowUpRight size={15} />
        </Link>
      </footer>
    </div>
  );
}