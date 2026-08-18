import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Check, Copy, Linkedin, Github, MapPin } from "lucide-react";

const EMAILJS_SERVICE_ID = "portfolio";
const EMAILJS_TEMPLATE_ID = "template_843ld7s";
const EMAILJS_PUBLIC_KEY = "ZokUVoyCk86pzHtls";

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
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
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
        <p className="text-2xl uppercase tracking-widest text-zinc-600 mb-6">Contact</p>
        <h1
          className="text-white leading-none"
          style={{ fontSize: "clamp(3rem, 9vw, 7rem)", letterSpacing: "-0.04em" }}
        >
          Let's work
          <br />
          <span className="text-zinc-600">together.</span>
        </h1>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 border-t border-white/[0.06] pt-16">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Info */}
          <div>
            <p className="text-zinc-400 text-lg leading-relaxed mb-12 max-w-md">
             <span>I'm actively looking for </span>
             <span className="text-white">internship opportunities, </span> 
             <span className="text-green-400">research collaborations</span>, 
             and <span className="text-white">freelance projects </span> 
             in robotics, embedded systems, and AI/ML.
            </p>

            {/* Email copy */}
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest text-zinc-600 mb-4">Email</p>
              <button
                onClick={handleCopy}
                className="group flex items-center gap-4 text-white hover:text-green-400 transition-colors duration-300"
              >
                <span className="text-lg md:text-2xl" style={{ letterSpacing: "-0.01em" }}>
                  {email}
                </span>
                <span className="text-zinc-600 group-hover:text-green-400 transition-colors">
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </span>
              </button>
              {copied && (
                <p className="text-xs text-green-400 uppercase tracking-widest mt-2">Copied!</p>
              )}
            </div>

            {/* Location */}
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest text-zinc-600 mb-4">Location</p>
              <div className="flex items-center gap-2 text-zinc-400">
                <MapPin className="w-4 h-4 text-zinc-600" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-600 mb-4">Online</p>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/davidadeyemoa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-zinc-400 hover:text-green-400 transition-colors text-sm uppercase tracking-widest"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Ade-yemo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-zinc-400 hover:text-green-400 transition-colors text-sm uppercase tracking-widest"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Availability cards */}
            <div className="mt-14 grid gap-4">
              {[
                { title: "Internships", desc: "Full or part-time roles in robotics, embedded systems, or AI/ML" },
                { title: "Research", desc: "Academic or industry research in autonomous systems and mechatronics" },
                { title: "Freelance", desc: "Embedded dev, ML models, hardware prototyping" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-white/[0.06] rounded-xl p-5 bg-[#0d0d0d] hover:border-green-400/30 transition-colors"
                >
                  <p className="text-white text-sm mb-1 uppercase tracking-wider">{item.title}</p>
                  <p className="text-zinc-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-600 mb-8">Send a message</p>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com" },
                { id: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="block text-xs uppercase tracking-widest text-zinc-600 mb-3">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.id}
                    name={field.id}
                    placeholder={field.placeholder}
                    className="w-full bg-transparent border-b border-white/[0.12] text-white placeholder-zinc-700 py-3 focus:border-green-400 focus:outline-none transition-colors text-base"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-zinc-600 mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full bg-transparent border-b border-white/[0.12] text-white placeholder-zinc-700 py-3 focus:border-green-400 focus:outline-none transition-colors resize-none text-base"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full border border-white/20 text-white py-4 rounded-full text-sm uppercase tracking-widest hover:bg-green-400 hover:border-green-400 hover:text-black transition-all duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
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
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-20 pt-16 border-t border-white/[0.06]">
        <p className="text-xs uppercase tracking-widest text-zinc-600 mb-8">Areas of Expertise</p>
        <div className="flex flex-wrap gap-3">
          {[
            "Autonomous Systems", "Machine Learning", "Embedded Systems", "Robotics Control",
            "Computer Vision", "IoT Development", "PID Control Systems", "Flight Controllers",
            "PCB Design", "Sensor Integration", "Python & C++", "Data Science",
            "ESP32 / Arduino", "MAVLink Protocol", "Deep Learning", "Signal Processing",
          ].map((skill) => (
            <span
              key={skill}
              className="text-xs uppercase tracking-widest text-zinc-600 border border-white/[0.06] px-4 py-2 rounded-full hover:border-green-400/40 hover:text-green-400 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
