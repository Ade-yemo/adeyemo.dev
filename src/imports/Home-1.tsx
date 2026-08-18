import { Link } from "react-router";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useEffect, useRef } from "react";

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
    year: "2024-Present",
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

export default function Home() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <main>
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10 pt-32 relative overflow-hidden max-w-7xl mx-auto">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-zinc-500">
              Available for internships & projects
            </span>
          </div>

          <h1
            className="text-white leading-[0.9] mb-8"
            style={{ fontSize: "clamp(3.5rem, 11vw, 10rem)", letterSpacing: "-0.04em" }}
          >
            David
            <br />
            <span className="text-zinc-600">Adeyemo</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/[0.06] pt-8 mt-8">
            <p className="text-zinc-400 max-w-md leading-relaxed" style={{ fontSize: "1.05rem" }}>
              Building{" "}
              <span className="text-green-400">autonomous systems</span>,{" "}
              <span className="text-white">AI applications</span>, and{" "}
              <span className="text-green-400">embedded solutions</span> that bridge software and hardware.
            </p>

            <div className="flex gap-4 shrink-0">
              <Link
                to="/projects"
                className="border border-white/20 text-white px-6 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
              >
                View Work
              </Link>
              <Link
                to="/contact"
                className="bg-green-400 text-black px-6 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-green-300 transition-all duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="border-y border-white/[0.06] py-4 overflow-hidden bg-[#0d0d0d]">
        <div
          className="flex gap-12 whitespace-nowrap w-max"
          style={{ animation: "marquee 45s linear infinite" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xs uppercase tracking-widest text-zinc-600 shrink-0">
              {item}
              <span className="text-green-400 ml-12">·</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.3%); }
          }
        `}</style>
      </div>

      {/* Stats row */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 border-b border-white/[0.06]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "7+", label: "Engineering Projects" },
            { value: "Lagos", label: "Nigeria" },
            { value: "Now", label: "Available" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="text-white mb-1"
                style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)", letterSpacing: "-0.03em" }}
              >
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Work */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-600">Selected Work</span>
          <div className="h-px flex-1 bg-white/[0.06]" />
          <Link
            to="/projects"
            className="text-xs uppercase tracking-widest text-zinc-500 hover:text-green-400 transition-colors"
          >
            All Projects →
          </Link>
        </div>

        <div className="space-y-0">
          {projects.slice(0, 3).map((project, index) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group block border-t border-white/[0.06] py-10 md:py-14"
            >
              <div className="grid md:grid-cols-[1fr_2fr_1fr] gap-6 md:gap-12 items-center">
                {/* Code + Year */}
                <div>
                  <div className="text-xs uppercase tracking-widest text-zinc-600 mb-1">
                    {project.code}
                  </div>
                  <div className="text-xs text-zinc-700 uppercase tracking-wider">{project.year}</div>
                </div>

                {/* Title */}
                <div>
                  <h3
                    className="text-white group-hover:text-green-400 transition-colors duration-300 leading-tight mb-3"
                    style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", letterSpacing: "-0.02em" }}
                  >
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-widest text-zinc-600 border border-white/[0.08] px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image + Arrow */}
                <div className="flex items-center justify-between md:justify-end gap-6">
                  <div className="w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden opacity-60 group-hover:opacity-100 transition-opacity duration-500 shrink-0">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="size-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <span className="text-zinc-700 group-hover:text-green-400 group-hover:translate-x-1 transition-all duration-300 text-xl shrink-0">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
          {/* Last border */}
          <div className="border-t border-white/[0.06]" />
        </div>
      </section>

      {/* About strip */}
      <section className="border-y border-white/[0.06] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-600 mb-8">About</p>
              <h2
                className="text-white leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}
              >
               I build systems
                <br />
                <span className="text-zinc-600">that operate</span>
                <br />
                in the real world.
              </h2>
            </div>
            <div className="flex flex-col justify-center gap-8 pt-4">
              <p className="text-zinc-400 leading-relaxed">
                I'm David Adeoluwa Adeyemo — I build autonomous systems, embedded firmware, and ML pipelines that operate in the real world. From bare-metal flight controllers to drone-based detection systems, I close the gap between software and hardware.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Autonomous Drones",
                  "Embedded Firmware",
                  "AI / ML Systems",
                  "Computer Vision",
                  "Robotics Control",
                  "IoT & ESP32",
                  "PCB Design & Fabrication",
                  "Python & C/C++",
                  "Hardware Debugging",
                  "Team Collaboration & Leadership",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-green-400 rounded-full shrink-0" />
                    <span className="text-sm text-zinc-500 uppercase tracking-wider">{skill}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="self-start text-sm text-green-400 uppercase tracking-widest hover:text-white transition-colors"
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
