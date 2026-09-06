import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";
import { Menu, Moon, Sun, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

function isOnHome(location: string) {
  return location === "/" || location === "";
}

export function SiteHeader() {
  const { theme, toggleTheme, switchable } = useTheme();
  const [open, setOpen] = useState(false);
  const [location, navigate] = useLocation();
  const [pendingHash, setPendingHash] = useState<string | null>(null);

  // Scroll to a section after navigating to the home page (e.g. About → Work).
  useEffect(() => {
    if (isOnHome(location) && pendingHash) {
      const id = pendingHash;
      setPendingHash(null);
      const raf = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
      return () => cancelAnimationFrame(raf);
    }
    if (!isOnHome(location)) window.scrollTo(0, 0);
  }, [location, pendingHash]);

  function handleNav(e: React.MouseEvent, href: string) {
    const hash = href.split("#")[1];
    if (!hash) return;
    if (isOnHome(location)) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      e.preventDefault();
      setOpen(false);
      setPendingHash(hash);
      navigate("/");
    }
  }

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Sanjay Aanand — home">
        <span className="mark">⌗</span>
        <span>Sanjay Aanand</span>
      </Link>
      <nav className="site-nav" aria-label="Primary">
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href} onClick={e => handleNav(e, link.href)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        {switchable ? (
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        ) : null}
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={16} /> : <Menu size={16} />}
          <span className="menu-toggle-label">Menu</span>
        </button>
      </div>
      {open ? (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={e => { handleNav(e, link.href); setOpen(false); }}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}