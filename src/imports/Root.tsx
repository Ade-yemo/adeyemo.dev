import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";

export default function Root() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <Link
            to="/"
            className="text-white tracking-tight hover:text-green-400 transition-colors duration-300"
            style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}
          >
            David Adeyemo
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm uppercase tracking-widest transition-colors duration-300 ${
                  location.pathname.startsWith(link.to)
                    ? "text-green-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-zinc-400 hover:text-white transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#080808] flex flex-col items-center justify-center gap-10">
          <Link to="/" className="text-4xl text-zinc-400 hover:text-white transition-colors">
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-4xl text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Page Content */}
      <Outlet />

      {/* Footer CTA */}
      <section className="border-t border-white/[0.06] mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-32">
          <div className="mb-16">
            <p className="text-2xl uppercase tracking-widest text-zinc-500 mb-6">
              Open to opportunities
            </p>
            <h2
              className="text-white leading-none mb-10"
              style={{ fontSize: "clamp(3rem, 10vw, 8rem)", letterSpacing: "-0.03em" }}
            >
              Let's build something.
            </h2>
            <a
              href="mailto:adeyemoadeoluwa31@gmail.com"
              className="inline-flex items-center gap-3 border border-white/20 text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Say hello →
            </a>
          </div>

          <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <span className="text-xs text-zinc-600 uppercase tracking-widest">
              © 2026 David Adeyemo Adeoluwa
            </span>
            <div className="flex gap-8">
              <a
                href="mailto:adeyemoadeoluwa31@gmail.com"
                className="text-xs text-zinc-500 uppercase tracking-widest hover:text-green-400 transition-colors"
              >
                Email
              </a>
              <a
                href="https://linkedin.com/in/Davidadeyemoa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-500 uppercase tracking-widest hover:text-green-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Ade-yemo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-500 uppercase tracking-widest hover:text-green-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
