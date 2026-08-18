import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { projects } from './Home';

const allCategories = ["All", "Drones / Robotics", "AI / Quantitative Finance", "AI / Climate Analytics", "Embedded / IoT", "Computer Vision"];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <main className="pt-32 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-16">
        <p className="text-2xl uppercase tracking-widest text-zinc-600 mb-6">Portfolio</p>
        <h1
          className="text-white leading-none mb-12"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", letterSpacing: "-0.04em" }}
        >
          All Work
        </h1>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-xs uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-200 ${
                active === cat
                  ? "bg-green-400 border-green-400 text-black"
                  : "border-white/[0.1] text-zinc-500 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 border-t border-white/[0.06]">
        {filtered.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 border-b border-white/[0.06] py-10 md:py-12"
          >
            {/* Left: Code */}
            <div className="shrink-0 w-24">
              <span className="text-xs uppercase tracking-widest text-zinc-700">{project.code}</span>
            </div>

            {/* Image */}
            <div className="shrink-0 w-full md:w-48 h-32 md:h-32 rounded-xl overflow-hidden bg-zinc-900">
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="size-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-xs uppercase tracking-widest text-zinc-600 border border-white/[0.08] px-2 py-1 rounded-full shrink-0">
                  {project.category}
                </span>
                <span className="text-xs uppercase tracking-widest text-zinc-700 pt-1">{project.year}</span>
              </div>
              <h2
                className="text-white group-hover:text-green-400 transition-colors duration-300 leading-tight mb-3"
                style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.7rem)", letterSpacing: "-0.02em" }}
              >
                {project.title}
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 max-w-xl">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[10px] uppercase tracking-widest text-zinc-700">
                    {tag} ·
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div className="shrink-0 text-zinc-700 group-hover:text-green-400 group-hover:translate-x-1 transition-all duration-300 text-2xl hidden md:block">
              →
            </div>
          </Link>
        ))}
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 text-center text-zinc-600 text-sm uppercase tracking-widest">
          No projects in this category yet.
        </div>
      )}
    </main>
  );
}
