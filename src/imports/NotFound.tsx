import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-widest text-zinc-600 mb-4">Error 404</p>
      <h1
        className="text-white leading-none mb-6"
        style={{ fontSize: "clamp(4rem, 15vw, 12rem)", letterSpacing: "-0.05em" }}
      >
        404
      </h1>
      <p className="text-zinc-500 mb-10 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link
          to="/"
          className="border border-white/20 text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="border border-white/10 text-zinc-500 px-6 py-3 rounded-full text-xs uppercase tracking-widest hover:border-green-400/40 hover:text-green-400 transition-all duration-300"
        >
          View Work
        </Link>
      </div>
    </main>
  );
}
