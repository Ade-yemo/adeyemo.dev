import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { projects } from './Home';

const allCategories = ["All", "Drones / Robotics", "AI / Quantitative Finance", "AI / Climate Analytics", "Embedded / IoT", "Computer Vision"];

const T = { border: "1px solid var(--pg-border)" };

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <main className="pt-32 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-16">
        <p className="text-2xl uppercase tracking-widest mb-6 animate-fade-up" style={{ color: "var(--pg-subtle)", animationDelay: "0.05s" }}>
          Portfolio
        </p>
        <h1
          className="leading-none mb-12 animate-fade-up"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", letterSpacing: "-0.04em", color: "var(--pg-fg)", animationDelay: "0.12s" }}
        >
          All Work
        </h1>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              data-active={active === cat ? true : undefined}
              className="btn-filter text-xs uppercase tracking-widest px-4 py-2 rounded-full"
              style={
                active === cat
                  ? { background: "var(--pg-green)", border: "1px solid var(--pg-green)", color: "var(--pg-card-bg)" }
                  : { border: T.border, color: "var(--pg-subtle)" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="max-w-7xl mx-auto px-6 md:px-10" style={{ borderTop: T.border }}>
        {filtered.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="project-row group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 py-10 md:py-12 px-4 -mx-4"
            style={{ borderBottom: T.border }}
          >
            {/* Code */}
            <div className="shrink-0 w-24">
              <span className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-dim)" }}>
                {project.code}
              </span>
            </div>

            {/* Image */}
            <div
              className="shrink-0 w-full md:w-48 h-32 rounded-xl overflow-hidden"
              style={{ background: "var(--pg-surface)" }}
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="size-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3 mb-3">
                <span
                  className="text-xs uppercase tracking-widest px-2 py-1 rounded-full shrink-0"
                  style={{ color: "var(--pg-subtle)", border: T.border }}
                >
                  {project.category}
                </span>
                <span className="text-xs uppercase tracking-widest pt-1" style={{ color: "var(--pg-dim)" }}>
                  {project.year}
                </span>
              </div>
              <h2
                className="leading-tight mb-3 transition-colors duration-300 group-hover:text-[color:var(--pg-green)]"
                style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.7rem)", letterSpacing: "-0.02em", color: "var(--pg-fg)" }}
              >
                {project.title}
              </h2>
              <p className="text-sm leading-relaxed line-clamp-2 max-w-xl" style={{ color: "var(--pg-subtle)" }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest" style={{ color: "var(--pg-dim)" }}>
                    {tag} ·
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div
              className="shrink-0 text-2xl hidden md:block group-hover:translate-x-1 transition-all duration-300"
              style={{ color: "var(--pg-dim)" }}
            >
              →
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          className="max-w-7xl mx-auto px-6 md:px-10 py-20 text-center text-sm uppercase tracking-widest"
          style={{ color: "var(--pg-dim)" }}
        >
          No projects in this category yet.
        </div>
      )}
    </main>
  );
}
