import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--pg-dim)" }}>
        Error 404
      </p>
      <h1
        className="leading-none mb-6"
        style={{ fontSize: "clamp(4rem, 15vw, 12rem)", letterSpacing: "-0.05em", color: "var(--pg-fg)" }}
      >
        404
      </h1>
      <p className="mb-10 max-w-sm" style={{ color: "var(--pg-subtle)" }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link
          to="/"
          className="px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all duration-300"
          style={{ border: "1px solid var(--pg-border-lg)", color: "var(--pg-fg)" }}
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all duration-300"
          style={{ border: "1px solid var(--pg-border)", color: "var(--pg-subtle)" }}
        >
          View Work
        </Link>
      </div>
    </main>
  );
}
