import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";
import { siteData } from "@/data/content";

const icons: Record<string, ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-8 h-8">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  laptop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-8 h-8">
      <rect x="2" y="3" width="20" height="14" rx="1" />
      <path d="M0 21h24" strokeLinecap="round" />
    </svg>
  ),
  lightbulb: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-8 h-8">
      <path d="M9 21h6M12 3a6 6 0 016 6c0 2.5-1.5 4.5-3 6H9c-1.5-1.5-3-3.5-3-6a6 6 0 016-6z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  graph: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="w-8 h-8">
      <path d="M3 3v18h18" strokeLinecap="round" />
      <path d="M7 16l4-5 4 3 4-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function PurposeValues() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { purposeValues, about, college } = siteData;
  const headerRef = useReveal();
  const gridRef = useReveal();
  const storyRef = useReveal();

  return (
    <section id="about" style={{ background: "#ffffff" }}>

      {/* Top band */}
      <div style={{ background: "#0a1628", paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div ref={headerRef} className="reveal flex flex-col md:flex-row gap-12 items-start">

            {/* Left text */}
            <div className="flex-1">
              <span className="section-label">About SMBC</span>
              <h2
                className="font-serif font-bold text-white leading-tight mb-4"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                {about.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}
              </h2>
              <div className="gold-line" />
            </div>

            {/* Right text */}
            <div className="flex-1">
              <p className="text-white/55 text-sm leading-relaxed mb-6">{about.body}</p>
              <blockquote
                className="border-l-2 pl-5 py-1"
                style={{ borderColor: "#D4AF37" }}
              >
                <p className="font-serif italic text-white/70 text-sm leading-relaxed mb-2">
                  "{college.founderQuote}"
                </p>
                <p className="text-xs text-white/30 uppercase tracking-widest">
                  — {college.founder}, Founder
                </p>
              </blockquote>
            </div>
          </div>

          {/* Departments */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px mt-12" style={{ background: "rgba(255,255,255,0.06)" }}>
            {about.departments.map((d) => (
              <div key={d.name} className="p-7 group hover:bg-white/5 transition-colors duration-300" style={{ background: "#0a1628" }}>
                <p className="font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">{d.name}</p>
                <p className="text-white/40 text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cards section */}
      <div style={{ background: "#f9fafb", paddingTop: "5rem", paddingBottom: "5rem" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">

          <div ref={storyRef} className="reveal text-center mb-12">
            <span className="section-label" style={{ color: "#1E3A8A" }}>Our Foundation</span>
            <h2
              className="font-serif font-bold"
              style={{ color: "#0a1628", fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)" }}
            >
              Vision, Mission &amp; Values
            </h2>
          </div>

          <div ref={gridRef} className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "#e8ecf4" }}>
            {purposeValues.map((card, i) => {
              const isHov = hovered === i;
              return (
                <div
                  key={card.label}
                  className="relative flex flex-col p-8 cursor-default group transition-all duration-350"
                  style={{
                    background: isHov ? "#1E3A8A" : "white",
                    transition: "background 0.35s ease",
                  }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Gold bottom accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-350"
                    style={{
                      background: "#D4AF37",
                      transform: isHov ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="mb-5 transition-all duration-350"
                    style={{ color: isHov ? "#D4AF37" : "#1E3A8A", transform: isHov ? "scale(1.08)" : "scale(1)" }}
                  >
                    {icons[card.icon]}
                  </div>

                  <p
                    className="text-xs font-semibold uppercase tracking-[0.25em] mb-2 transition-colors duration-350"
                    style={{ color: isHov ? "rgba(255,255,255,0.4)" : "#9ca3af" }}
                  >
                    {card.label}
                  </p>

                  <h3
                    className="font-serif font-bold mb-3 transition-colors duration-350"
                    style={{
                      color: isHov ? "white" : "#1E3A8A",
                      fontSize: "1.05rem",
                    }}
                  >
                    {card.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed flex-1 transition-colors duration-350"
                    style={{ color: isHov ? "rgba(255,255,255,0.6)" : "#6b7280" }}
                  >
                    {card.body}
                  </p>

                  {/* Arrow */}
                  <div
                    className="mt-5 transition-all duration-350"
                    style={{
                      opacity: isHov ? 1 : 0,
                      transform: isHov ? "translateX(0)" : "translateX(-6px)",
                      color: "#D4AF37",
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stats row */}
          <div
            className="reveal mt-14 grid grid-cols-2 md:grid-cols-4 gap-px"
            style={{ background: "#e8ecf4" }}
          >
            {[
              { value: "2017", label: "Year Founded", sub: "G.C." },
              { value: "9", label: "Programs", sub: "Degree & TVET" },
              { value: "2", label: "Departments", sub: "Health & Business" },
              { value: "2026", label: "Class Intake", sub: "Now Accepting" },
            ].map((s) => (
              <div key={s.label} className="bg-white p-7 text-center group hover:bg-[#1E3A8A] transition-all duration-350 cursor-default">
                <p
                  className="font-serif font-bold mb-1 transition-colors duration-350 group-hover:text-[#D4AF37]"
                  style={{ fontSize: "2.2rem", color: "#1E3A8A", lineHeight: 1 }}
                >
                  {s.value}
                </p>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest group-hover:text-white/60 transition-colors duration-350"
                  style={{ fontSize: "0.65rem" }}>
                  {s.label}
                </p>
                <p className="text-xs text-gray-300 group-hover:text-white/30 transition-colors duration-350 mt-0.5"
                  style={{ fontSize: "0.6rem" }}>
                  {s.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
