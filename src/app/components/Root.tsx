import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { X, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Root() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const duration = 600;
    const start = window.scrollY;
    const startTime = performance.now();
    const ease = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const scroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, start * (1 - ease(progress)));
      if (progress < 1) requestAnimationFrame(scroll);
    };
    requestAnimationFrame(scroll);
  }, [location.pathname]);

  const navLinks = [
    { label: "Work", to: "/projects" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden transition-colors duration-300" style={{ background: "var(--pg-bg)", color: "var(--pg-fg)" }}>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "var(--pg-overlay)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid var(--pg-border)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <Link
            to="/"
            className="home-link tracking-tight"
            style={{ fontSize: "1.05rem", letterSpacing: "-0.01em", color: "var(--pg-fg)" }}
          >
            David Adeyemo
          </Link>

          {/* Desktop links + toggle */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link text-sm uppercase tracking-widest transition-colors duration-300 ${location.pathname.startsWith(link.to) ? "active" : ""}`}
                style={{
                  color: location.pathname.startsWith(link.to)
                    ? "var(--pg-green)"
                    : "var(--pg-subtle)",
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Animated theme toggle */}
            <ThemeToggle isDark={isDark} onToggle={toggle} />
          </div>

          {/* Mobile: toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle isDark={isDark} onToggle={toggle} />
            <button
              className="transition-colors"
              style={{ color: "var(--pg-subtle)" }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10"
          style={{ background: "var(--pg-bg)" }}
        >
          <Link
            to="/"
            className="hover-accent text-4xl transition-colors"
            style={{ color: "var(--pg-muted)", letterSpacing: "-0.02em" }}
          >
            Home ↩
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="hover-accent text-4xl transition-colors"
              style={{ color: "var(--pg-muted)", letterSpacing: "-0.02em" }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Page Content */}
      <Outlet />

      {/* Footer CTA */}
      <section style={{ borderTop: "1px solid var(--pg-border)" }} className="mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-32">
          <div className="mb-16">
            <p className="text-2xl uppercase tracking-widest mb-6" style={{ color: "var(--pg-subtle)" }}>
              Open to opportunities
            </p>
            <h2
              className="leading-none mb-10"
              style={{ fontSize: "clamp(3rem, 10vw, 8rem)", letterSpacing: "-0.03em", color: "var(--pg-fg)" }}
            >
              Let's build something.
            </h2>
            <a
              href="mailto:adeyemoadeoluwa31@gmail.com"
              className="btn-pill inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm uppercase tracking-widest"
              style={{ border: "1px solid var(--pg-border-lg)", color: "var(--pg-fg)" }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "var(--pg-fg)";
                el.style.color = "var(--pg-bg)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "transparent";
                el.style.color = "var(--pg-fg)";
              }}
            >
              Say hello →
            </a>
          </div>

          <div
            className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            style={{ borderTop: "1px solid var(--pg-border)" }}
          >
            <span className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-dim)" }}>
              © 2026 David Adeyemo Adeoluwa
            </span>
            <div className="flex gap-8">
              {[
                { label: "Email", href: "mailto:adeyemoadeoluwa31@gmail.com" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/davidadeyemoa/", external: true },
                { label: "GitHub", href: "https://github.com/Ade-yemo", external: true },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="footer-link text-xs uppercase tracking-widest"
                  style={{ color: "var(--pg-subtle)" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─── Animated theme toggle ─────────────────────────────────────── */
function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex items-center shrink-0"
      style={{
        width: 48,
        height: 26,
        borderRadius: 999,
        border: "1px solid var(--pg-border-lg)",
        background: isDark ? "#1a1a1a" : "#e5e5e0",
        transition: "background 0.3s ease, border-color 0.3s ease",
        cursor: "pointer",
      }}
    >
      {/* Track icons */}
      <Sun
        className="absolute"
        style={{
          width: 11,
          height: 11,
          left: 5,
          color: isDark ? "var(--pg-dim)" : "var(--pg-green)",
          transition: "color 0.3s ease",
        }}
      />
      <Moon
        className="absolute"
        style={{
          width: 11,
          height: 11,
          right: 5,
          color: isDark ? "var(--pg-green)" : "var(--pg-dim)",
          transition: "color 0.3s ease",
        }}
      />

      {/* Sliding thumb */}
      <span
        style={{
          position: "absolute",
          top: 2,
          left: isDark ? "calc(100% - 22px)" : 2,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: isDark ? "#4ade80" : "#16a34a",
          transition: "left 0.3s cubic-bezier(0.34,1.56,0.64,1), background 0.3s ease",
          boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
        }}
      />
    </button>
  );
}
