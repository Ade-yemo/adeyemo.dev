import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Check, Copy, Linkedin, Github, MapPin } from "lucide-react";

const EMAILJS_SERVICE_ID = "portfolio";
const EMAILJS_TEMPLATE_ID = "template_843ld7s";
const EMAILJS_PUBLIC_KEY = "ZokUVoyCk86pzHtls";

const T = { border: "1px solid var(--pg-border)" };

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "adeyemoadeoluwa31@gmail.com";
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(() => {
        setStatus("sent");
        formRef.current?.reset();
        setTimeout(() => setStatus("idle"), 4000);
      })
      .catch(() => {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      });
  };

  return (
    <main className="pt-32 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-20">
        <p
          className="text-2xl uppercase tracking-widest mb-6 animate-fade-up"
          style={{ color: "var(--pg-subtle)", animationDelay: "0.05s" }}
        >
          Contact
        </p>
        <h1
          className="leading-none animate-fade-up"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", letterSpacing: "-0.04em", color: "var(--pg-fg)", animationDelay: "0.12s" }}
        >
          Let's work
          <br />
          <span style={{ color: "var(--pg-dim)" }}>together.</span>
        </h1>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16" style={{ borderTop: T.border }}>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">

          {/* Left: Info */}
          <div>
            <p className="text-lg leading-relaxed mb-12 max-w-md" style={{ color: "var(--pg-muted)" }}>
              I'm actively looking for{" "}
              <span style={{ color: "var(--pg-fg)" }}>internship opportunities</span>,{" "}
              <span style={{ color: "var(--pg-green)" }}>research collaborations</span>, and{" "}
              <span style={{ color: "var(--pg-fg)" }}>freelance projects</span>{" "}
              in robotics, embedded systems, and AI/ML.
            </p>

            {/* Email copy */}
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--pg-dim)" }}>
                Email
              </p>
              <button
                onClick={handleCopy}
                className="hover-accent group flex items-center gap-4"
                style={{ color: "var(--pg-fg)" }}
              >
                <span className="text-lg md:text-2xl" style={{ letterSpacing: "-0.01em" }}>
                  {email}
                </span>
                <span style={{ color: "var(--pg-subtle)" }}>
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </span>
              </button>
              {copied && (
                <p className="text-xs uppercase tracking-widest mt-2" style={{ color: "var(--pg-green)" }}>
                  Copied!
                </p>
              )}
            </div>

            {/* Location */}
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--pg-dim)" }}>
                Location
              </p>
              <div className="flex items-center gap-2" style={{ color: "var(--pg-muted)" }}>
                <MapPin className="w-4 h-4" style={{ color: "var(--pg-subtle)" }} />
                <span>Lagos, Nigeria</span>
              </div>
            </div>

            {/* Social */}
            <div className="mb-14">
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--pg-dim)" }}>
                Online
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/davidadeyemoa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-accent flex items-center gap-2 text-sm uppercase tracking-widest"
                  style={{ color: "var(--pg-muted)" }}
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Ade-yemo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-accent flex items-center gap-2 text-sm uppercase tracking-widest"
                  style={{ color: "var(--pg-muted)" }}
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Availability cards — glow-card (box-shadow + border glow) */}
            <div className="grid gap-4">
              {[
                { title: "Internships", desc: "Full or part-time roles in robotics, embedded systems, or AI/ML" },
                { title: "Research", desc: "Academic or industry research in autonomous systems and mechatronics" },
                { title: "Freelance", desc: "Embedded dev, ML models, hardware prototyping" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glow-card rounded-xl p-5"
                  style={{ border: T.border, background: "var(--pg-surface)" }}
                >
                  <p className="text-sm mb-1 uppercase tracking-wider" style={{ color: "var(--pg-fg)" }}>
                    {item.title}
                  </p>
                  <p className="text-sm" style={{ color: "var(--pg-subtle)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-8" style={{ color: "var(--pg-dim)" }}>
              Send a message
            </p>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com" },
                { id: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block text-xs uppercase tracking-widest mb-3"
                    style={{ color: "var(--pg-dim)" }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    name={field.id}
                    placeholder={field.placeholder}
                    className="form-field w-full bg-transparent py-3 text-base"
                    style={{ borderBottom: "1px solid var(--pg-border-md)", color: "var(--pg-fg)" }}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-widest mb-3"
                  style={{ color: "var(--pg-dim)" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="form-field w-full bg-transparent py-3 resize-none text-base"
                  style={{ borderBottom: "1px solid var(--pg-border-md)", color: "var(--pg-fg)" }}
                />
              </div>

              {/* Submit — full accent fill on hover (from import) + ambient glow */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-submit w-full py-4 rounded-full text-sm uppercase tracking-widest mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ border: "1px solid var(--pg-border-lg)", color: "var(--pg-fg)" }}
              >
                {status === "sending" && "Sending..."}
                {status === "sent" && "Message Sent ✓"}
                {status === "error" && "Failed — Try Again"}
                {status === "idle" && "Send Message →"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Skills strip */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-20 pt-16" style={{ borderTop: T.border }}>
        <p className="text-xs uppercase tracking-widest mb-8" style={{ color: "var(--pg-dim)" }}>
          Areas of Expertise
        </p>
        <div className="flex flex-wrap gap-3">
          {[
            "Autonomous Systems", "Machine Learning", "Embedded Systems", "Robotics Control",
            "Computer Vision", "IoT Development", "PID Control Systems", "Flight Controllers",
            "PCB Design", "Sensor Integration", "Python & C++", "Data Science",
            "ESP32 / Arduino", "MAVLink Protocol", "Deep Learning", "Signal Processing",
          ].map((skill) => (
            <span
              key={skill}
              className="skill-tag text-xs uppercase tracking-widest px-4 py-2 rounded-full"
              style={{ border: T.border, color: "var(--pg-subtle)" }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
