import { Link } from "react-router";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useRef, useState, useCallback } from "react";

export const projects = [
  {
    id: 1,
    code: "DAA-001",
    title: "Autonomous Drone & Flight Control Stack",
    category: "Drones / Robotics",
    tags: ["Embedded Systems", "C++", "PID Control", "MAVLink"],
    year: "2024–Present",
    image: "/images/drone.jpg",
    description: "Low-level autonomous flight systems and robotics control engineering built on a custom ESP32 flight controller.",
  },
  {
    id: 2,
    code: "DAA-002",
    title: "Financial AI Prediction Platform",
    category: "AI / Quantitative Finance",
    tags: ["Machine Learning", "Python", "LSTM", "Trading"],
    year: "2024–Present",
    image: "/images/predictor.jpg",
    description: "ML-enhanced market intelligence and algorithmic trading system with real-time prediction pipelines.",
  },
  {
    id: 3,
    code: "DAA-003",
    title: "Natural Disaster Prediction Pipeline",
    category: "AI / Climate Analytics",
    tags: ["Data Science", "Random Forest", "LSTM", "Satellite"],
    year: "2026",
    image: "/images/climate.jpg",
    description: "AI-assisted environmental risk prediction and anomaly detection using satellite and seismic data.",
  },
  {
    id: 4,
    code: "DAA-004",
    title: "ESP32 Embedded Systems Lab",
    category: "Embedded / IoT",
    tags: ["ESP32", "FreeRTOS", "MQTT", "Sensors"],
    year: "2023–Present",
    image: "/images/embedded.jpg",
    description: "Connected embedded systems and real-time wireless control protocols across multiple IoT use-cases.",
  },
  {
    id: 5,
    code: "DAA-005",
    title: "Webserver-Controlled Automatic Door System",
    category: "Embedded / IoT",
    tags: ["ESP32", "WebServer", "Servo Control", "C++"],
    year: "2026",
    image: "/images/switch.png",
    description: "WiFi-enabled automatic door system controlled via a local webserver interface, built on ESP32 with real-time servo actuation.",
  },
  {
    id: 6,
    code: "DAA-006",
    title: "Line Following Robot",
    category: "Drones / Robotics",
    tags: ["Robotics", "IR Sensors", "PID Control", "C++"],
    year: "2025",
    image: "/images/line.png",
    description: "Ground robot using IR sensors to follow a line path with precision and stability.",
  },
  {
    id: 7,
    code: "DAA-007",
    title: "A9G GPS/GSM Tracker System",
    category: "Embedded / IoT",
    tags: ["ESP32-C3", "GPS", "GSM", "FreeRTOS"],
    year: "2026",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
    description: "Real-time GPS tracking system with GSM connectivity, SMS command interface, and FreeRTOS multitasking on ESP32-C3.",
  },
];

const marqueeItems = [
  "Autonomous Systems",
  "AI / Machine Learning",
  "Embedded Development",
  "Robotics Control",
  "Computer Vision",
  "IoT Engineering",
  "PID Controllers",
  "Deep Learning",
  "Signal Processing",
  "ESP32 / Arduino",
  "PCB Design & Fabrication",
  "Python & C/C++",
  "Hardware Debugging",
];

const T = {
  border: "1px solid var(--pg-border)",
  borderMd: "1px solid var(--pg-border-md)",
  borderLg: "1px solid var(--pg-border-lg)",
};

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 40 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return (
    <main>
      {/* Hero */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10 pt-32 relative overflow-hidden max-w-7xl mx-auto"
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(var(--pg-fg) 1px, transparent 1px),
                              linear-gradient(90deg, var(--pg-fg) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Cursor-following ambient glow */}
        <div
          className="absolute pointer-events-none transition-[left,top] duration-700 ease-out"
          style={{
            left: `${glowPos.x}%`,
            top: `${glowPos.y}%`,
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, var(--pg-green-glow) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10 animate-fade-up" style={{ animationDelay: "0.05s" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--pg-green)" }} />
            <span className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-subtle)" }}>
              Available for internships &amp; projects
            </span>
          </div>

          <h1
            className="leading-[0.9] mb-8 animate-fade-up"
            style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)", letterSpacing: "-0.04em", color: "var(--pg-fg)", animationDelay: "0.12s" }}
          >
            David
            <br />
            <span style={{ color: "var(--pg-dim)" }}>Adeyemo</span>
          </h1>

          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 mt-8 animate-fade-up"
            style={{ borderTop: T.border, animationDelay: "0.22s" }}
          >
            <p className="max-w-md leading-relaxed" style={{ fontSize: "1.05rem", color: "var(--pg-muted)" }}>
              Building{" "}
              <span style={{ color: "var(--pg-green)" }}>autonomous systems</span>,{" "}
              <span style={{ color: "var(--pg-fg)" }}>AI applications</span>, and{" "}
              <span style={{ color: "var(--pg-green)" }}>embedded solutions</span> that bridge software and hardware.
            </p>

            <div className="flex gap-4 shrink-0">
              {/* View Work — fill-on-hover (from import) + pill glow */}
              <Link
                to="/projects"
                className="btn-fill px-6 py-3 rounded-full text-sm uppercase tracking-widest"
                style={{ border: T.borderLg, color: "var(--pg-fg)" }}
              >
                View Work
              </Link>
              {/* Contact — accent bg, darkens on hover */}
              <Link
                to="/contact"
                className="btn-accent px-6 py-3 rounded-full text-sm uppercase tracking-widest"
                style={{ background: "var(--pg-green)", color: "var(--pg-card-bg)" }}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div
        className="py-4 overflow-hidden"
        style={{ borderTop: T.border, borderBottom: T.border, background: "var(--pg-surface)" }}
      >
        <div
          ref={marqueeRef}
          className="flex gap-12 whitespace-nowrap w-max"
          style={{ animation: "marquee 45s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="text-xs uppercase tracking-widest shrink-0"
              style={{ color: "var(--pg-dim)" }}
            >
              {item}
              <span className="ml-12" style={{ color: "var(--pg-green)" }}>·</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* Stats row */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10" style={{ borderBottom: T.border }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "7+", label: "Engineering Projects" },
            { value: "Lagos", label: "Nigeria" },
            { value: "Now", label: "Available" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glow-card p-4 rounded-xl"
              style={{ border: T.border }}
            >
              <div
                className="mb-1"
                style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)", letterSpacing: "-0.03em", color: "var(--pg-fg)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-dim)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Work */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-dim)" }}>
            Selected Work
          </span>
          <div className="h-px flex-1" style={{ background: "var(--pg-border)" }} />
          <Link
            to="/projects"
            className="hover-accent text-xs uppercase tracking-widest"
            style={{ color: "var(--pg-subtle)" }}
          >
            All Projects →
          </Link>
        </div>

        <div>
          {projects.slice(0, 3).map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="project-row group block py-10 md:py-14 px-4 -mx-4 rounded-lg"
              style={{ borderTop: T.border }}
            >
              <div className="grid md:grid-cols-[1fr_2fr_1fr] gap-6 md:gap-12 items-center">
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--pg-dim)" }}>
                    {project.code}
                  </div>
                  <div className="text-xs uppercase tracking-wider" style={{ color: "var(--pg-dim)" }}>
                    {project.year}
                  </div>
                </div>

                <div>
                  <h3
                    className="leading-tight mb-3 transition-colors duration-300 group-hover:text-[color:var(--pg-green)]"
                    style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", letterSpacing: "-0.02em", color: "var(--pg-fg)" }}
                  >
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full"
                        style={{ color: "var(--pg-dim)", border: T.border }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6">
                  <div
                    className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden shrink-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="size-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <span
                    className="text-xl shrink-0 group-hover:translate-x-2 group-hover:text-[color:var(--pg-green)] transition-all duration-300"
                    style={{ color: "var(--pg-dim)" }}
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
          <div style={{ borderTop: T.border }} />
        </div>
      </section>

      {/* About strip */}
      <section style={{ borderTop: T.border, borderBottom: T.border, background: "var(--pg-surface)" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs uppercase tracking-widest mb-8" style={{ color: "var(--pg-dim)" }}>
                About
              </p>
              <h2
                className="leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em", color: "var(--pg-fg)" }}
              >
                I build systems
                <br />
                <span style={{ color: "var(--pg-dim)" }}>that operate</span>
                <br />
                in the real world.
              </h2>
            </div>
            <div className="flex flex-col justify-center gap-8 pt-4">
              <p className="leading-relaxed" style={{ color: "var(--pg-muted)" }}>
                I'm David Adeoluwa Adeyemo — I build autonomous systems, embedded firmware, and ML pipelines that operate in the real world. From bare-metal flight controllers to drone-based detection systems, I close the gap between software and hardware.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Autonomous Drones", "Embedded Firmware", "AI / ML Systems", "Computer Vision",
                  "Robotics Control", "IoT & ESP32", "PCB Design & Fabrication", "Python & C/C++",
                  "Hardware Debugging", "Team Collaboration & Leadership",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "var(--pg-green)" }} />
                    <span className="text-sm uppercase tracking-wider" style={{ color: "var(--pg-subtle)" }}>
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="hover-accent-glow self-start text-sm uppercase tracking-widest"
                style={{ color: "var(--pg-green)" }}
              >
                Get in touch →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
