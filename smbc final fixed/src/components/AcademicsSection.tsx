import { useState, useRef, useEffect, useCallback } from "react";
import { siteData, type Program } from "@/data/content";

const allPrograms = [...siteData.programs.degree, ...siteData.programs.tvet];

const gradients = [
  "135deg, #0a1628 0%, #1E3A8A 100%",
  "135deg, #0f2040 0%, #2a52a0 100%",
  "135deg, #1E3A8A 0%, #0a1628 100%",
  "135deg, #0d1f45 0%, #1E3A8A 100%",
  "135deg, #0a1628 0%, #1a3070 100%",
  "135deg, #162040 0%, #2a52a0 100%",
  "135deg, #1E3A8A 0%, #0d1f45 100%",
  "135deg, #0a1628 0%, #1E3A8A 100%",
  "135deg, #0f2040 0%, #1E3A8A 100%",
];

/* ── Scroll-reveal hook used by mobile cards ── */
function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)";
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Program detail full-screen overlay ── */
function DetailView({ program, onBack }: { program: Program; onBack: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto"
      style={{ background: "rgba(10,22,40,0.98)", backdropFilter: "blur(20px)" }}
    >
      <div
        className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-8 my-4"
        style={{ animation: "scaleIn 0.38s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        {/* Back */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-8 text-white/40 hover:text-[#D4AF37] transition-colors duration-300 group"
          style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M10 4L6 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Programs
        </button>

        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-xs font-bold uppercase tracking-widest px-3 py-1"
            style={{ background: "#D4AF37", color: "#0a1628", fontSize: "0.65rem" }}
          >
            {program.tier}
          </span>
          <span className="text-white/30 text-xs uppercase tracking-widest">{program.duration}</span>
        </div>

        <h2
          className="font-serif font-bold text-white leading-tight mb-2"
          style={{ fontSize: "clamp(1.7rem, 5vw, 2.8rem)" }}
        >
          {program.title}
        </h2>
        <div className="gold-line mb-5" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Narrative */}
          <div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">{program.vision}</p>
            <p className="text-white/40 text-sm leading-relaxed">{program.action}</p>
          </div>
          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="section-label mb-3">What You Will Learn</p>
              <ul className="space-y-2">
                {program.learn.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#D4AF37" }} />
                    <span className="text-sm text-white/60">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="section-label mb-3">Career Paths</p>
              <div className="flex flex-wrap gap-2">
                {program.careers.map((c) => (
                  <span key={c} className="px-3 py-1 text-xs text-white/50 border border-white/10">{c}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
              {[
                { label: "Award", value: program.award },
                { label: "Duration", value: program.duration },
                { label: "Stream", value: program.stream.split(" ")[0] },
              ].map((d) => (
                <div key={d.label} className="p-4" style={{ background: "#0a1628" }}>
                  <p className="text-white/25 uppercase tracking-widest mb-1" style={{ fontSize: "0.55rem" }}>{d.label}</p>
                  <p className="font-serif font-bold text-white text-sm">{d.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Mobile card with scroll-reveal ── */
function MobileCard({ prog, idx, onSelect }: { prog: Program; idx: number; onSelect: (p: Program) => void }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onClick={() => onSelect(prog)}
      className="relative cursor-pointer group mx-4 mb-3"
      style={{
        background: "white",
        border: "1px solid #eef0f8",
        borderLeft: "3px solid #1E3A8A",
      }}
    >
      {/* Gold left accent on hover */}
      <div
        className="absolute left-[-3px] top-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "#D4AF37" }}
      />
      <div className="flex items-center p-4 gap-4">
        {/* Number */}
        <span
          className="font-serif font-bold shrink-0 tabular-nums transition-colors duration-300 group-hover:text-[#D4AF37]"
          style={{ fontSize: "clamp(1.6rem, 6vw, 2rem)", color: "#dde2ee", lineHeight: 1 }}
        >
          {String(idx + 1).padStart(2, "0")}
        </span>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <p
            className="font-serif font-bold text-[#1E3A8A] group-hover:text-[#0f2548] transition-colors duration-300 truncate"
            style={{ fontSize: "clamp(0.9rem, 3.5vw, 1.05rem)" }}
          >
            {prog.title}
          </p>
          <p className="text-gray-400 uppercase tracking-widest mt-0.5" style={{ fontSize: "0.6rem" }}>
            {prog.tier} · {prog.duration}
          </p>
        </div>
        {/* Arrow */}
        <div
          className="shrink-0 text-[#1E3A8A] opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M3 8h10M9 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ── Desktop split layout ── */
function DesktopLayout({ onSelect }: { onSelect: (p: Program) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleScroll = useCallback(() => {
    const container = rightRef.current;
    if (!container) return;
    let closest = 0, minDist = Infinity;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().top - container.getBoundingClientRect().top - 100);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    setActiveIdx(closest);
  }, []);

  useEffect(() => {
    const container = rightRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const active = allPrograms[activeIdx];

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* LEFT sticky panel */}
      <div
        className="w-[44%] relative flex flex-col justify-center overflow-hidden transition-all duration-700"
        style={{ background: `linear-gradient(${gradients[activeIdx % gradients.length]})` }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #D4AF37, transparent)" }} />

        <div className="relative z-10 px-10 py-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-bold uppercase tracking-widest px-3 py-1" style={{ background: "#D4AF37", color: "#0a1628", fontSize: "0.6rem" }}>
              {active.tier}
            </span>
            <span className="text-white/25 text-xs uppercase tracking-widest">{active.award}</span>
          </div>
          <h3
            key={active.id}
            className="font-serif font-bold text-white leading-tight mb-2"
            style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", animation: "fadeUp 0.38s cubic-bezier(0.16,1,0.3,1)" }}
          >
            {active.title}
          </h3>
          <div className="gold-line mb-4" />
          <p
            key={`${active.id}-v`}
            className="text-white/50 text-sm leading-relaxed mb-7 max-w-xs"
            style={{ animation: "fadeUp 0.38s cubic-bezier(0.16,1,0.3,1) 0.05s both" }}
          >
            {active.vision.slice(0, 120)}…
          </p>
          <button
            onClick={() => onSelect(active)}
            className="flex items-center gap-3 text-white/50 hover:text-[#D4AF37] transition-colors duration-300 group"
            style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}
          >
            Explore Program
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform duration-300 group-hover:translate-x-1">
              <path d="M2 6.5h9M7 3l3.5 3.5L7 10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="absolute bottom-5 right-6 font-serif font-bold text-white/04 select-none pointer-events-none" style={{ fontSize: "5rem", lineHeight: 1 }}>
          {active.award}
        </div>
      </div>

      {/* RIGHT scrollable list */}
      <div ref={rightRef} className="w-[56%] overflow-y-auto bg-white" style={{ scrollBehavior: "smooth" }}>
        <div className="px-8 lg:px-10 pt-5 pb-1">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">Tier I — Degree Programs</p>
        </div>
        {siteData.programs.degree.map((prog, i) => {
          const idx = i;
          const isActive = activeIdx === idx;
          const isHov = hovered === idx;
          return (
            <div
              key={prog.id}
              ref={(el) => { itemRefs.current[idx] = el; }}
              className="relative px-8 lg:px-10 py-5 cursor-pointer transition-all duration-250"
              style={{ background: isActive ? "#f0f4ff" : isHov ? "#f8faff" : "white", borderBottom: "1px solid #f1f3f8" }}
              onMouseEnter={() => { setHovered(idx); setActiveIdx(idx); }}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelect(prog)}
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-300" style={{ background: "#D4AF37", opacity: isActive ? 1 : 0 }} />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-serif font-bold tabular-nums shrink-0 transition-colors duration-300"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: isActive ? "#1E3A8A" : "#e5e9f5", lineHeight: 1 }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-serif font-bold transition-colors duration-300"
                      style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)", color: isActive ? "#1E3A8A" : "#1a2440" }}>
                      {prog.title}
                    </p>
                    <p className="text-gray-400 uppercase tracking-widest mt-0.5" style={{ fontSize: "0.6rem" }}>
                      {prog.award} · {prog.duration}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 transition-all duration-300" style={{ opacity: isActive || isHov ? 1 : 0, transform: isActive || isHov ? "translateX(0)" : "translateX(-5px)", color: "#1E3A8A" }}>
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M3 8.5h11M9.5 4l4.5 4.5L9.5 13" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: isActive ? "44px" : "0", opacity: isActive ? 1 : 0, marginTop: isActive ? "8px" : 0 }}>
                <div className="flex flex-wrap gap-1.5 ml-14">
                  {prog.learn.slice(0, 3).map((item) => (
                    <span key={item} className="text-xs px-2 py-0.5 border" style={{ borderColor: "#dde2ee", color: "#9ca3af", fontSize: "0.6rem" }}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        <div className="px-8 lg:px-10 pt-6 pb-1">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">Tier II — TVET Programs</p>
        </div>
        {siteData.programs.tvet.map((prog, i) => {
          const idx = siteData.programs.degree.length + i;
          const isActive = activeIdx === idx;
          const isHov = hovered === idx;
          return (
            <div
              key={prog.id}
              ref={(el) => { itemRefs.current[idx] = el; }}
              className="relative px-8 lg:px-10 py-5 cursor-pointer transition-all duration-250"
              style={{ background: isActive ? "#f0f4ff" : isHov ? "#f8faff" : "white", borderBottom: "1px solid #f1f3f8" }}
              onMouseEnter={() => { setHovered(idx); setActiveIdx(idx); }}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onSelect(prog)}
            >
              <div className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-300" style={{ background: "#D4AF37", opacity: isActive ? 1 : 0 }} />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-serif font-bold tabular-nums shrink-0 transition-colors duration-300"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", color: isActive ? "#1E3A8A" : "#e5e9f5", lineHeight: 1 }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-serif font-bold transition-colors duration-300"
                      style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)", color: isActive ? "#1E3A8A" : "#1a2440" }}>
                      {prog.title}
                    </p>
                    <p className="text-gray-400 uppercase tracking-widest mt-0.5" style={{ fontSize: "0.6rem" }}>
                      TVET · {prog.duration}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 transition-all duration-300" style={{ opacity: isActive || isHov ? 1 : 0, transform: isActive || isHov ? "translateX(0)" : "translateX(-5px)", color: "#1E3A8A" }}>
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M3 8.5h11M9.5 4l4.5 4.5L9.5 13" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: isActive ? "44px" : "0", opacity: isActive ? 1 : 0, marginTop: isActive ? "8px" : 0 }}>
                <div className="flex flex-wrap gap-1.5 ml-14">
                  {prog.learn.slice(0, 3).map((item) => (
                    <span key={item} className="text-xs px-2 py-0.5 border" style={{ borderColor: "#dde2ee", color: "#9ca3af", fontSize: "0.6rem" }}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        <div className="h-10" />
      </div>
    </div>
  );
}

/* ── Mobile scrollable list ── */
function MobileLayout({ onSelect }: { onSelect: (p: Program) => void }) {
  const headerRef = useScrollReveal<HTMLDivElement>();

  return (
    <div className="overflow-y-auto flex-1 pb-8" style={{ background: "#f9fafb" }}>
      {/* Tier I */}
      <div ref={headerRef} className="px-4 pt-5 pb-2">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">Tier I — Degree Programs</p>
      </div>
      {siteData.programs.degree.map((prog, i) => (
        <MobileCard key={prog.id} prog={prog} idx={i} onSelect={onSelect} />
      ))}

      {/* Tier II */}
      <div className="px-4 pt-6 pb-2">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">Tier II — TVET Programs</p>
      </div>
      {siteData.programs.tvet.map((prog, i) => (
        <MobileCard key={prog.id} prog={prog} idx={siteData.programs.degree.length + i} onSelect={onSelect} />
      ))}
    </div>
  );
}

/* ── Main export ── */
export default function AcademicsSection() {
  const [selected, setSelected] = useState<Program | null>(null);
  const headerRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="academics"
      className="flex flex-col"
      style={{
        background: "#f9fafb",
        /* Desktop: full viewport height with overflow hidden for the split panel */
        height: undefined,
      }}
    >
      {/* Header — always visible */}
      <div
        ref={headerRef}
        className="shrink-0 px-4 sm:px-8 md:px-12 py-5 md:py-6 flex items-end justify-between"
        style={{ borderBottom: "1px solid rgba(30,58,138,0.08)", background: "#f9fafb" }}
      >
        <div>
          <span className="section-label" style={{ color: "#1E3A8A", fontSize: "0.62rem" }}>Academic Programmes</span>
          <h2
            className="font-serif font-bold"
            style={{ color: "#0a1628", fontSize: "clamp(1.3rem, 3vw, 2rem)" }}
          >
            Schools of Excellence
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 font-bold text-white uppercase" style={{ background: "#1E3A8A", fontSize: "0.58rem", letterSpacing: "0.1em" }}>
            {siteData.programs.degree.length} Degree
          </span>
          <span className="px-2.5 py-1 font-bold uppercase" style={{ background: "#0a1628", color: "rgba(255,255,255,0.65)", fontSize: "0.58rem", letterSpacing: "0.1em" }}>
            {siteData.programs.tvet.length} TVET
          </span>
        </div>
      </div>

      {/* Desktop: fixed-height split panel */}
      <div className="hidden md:flex flex-col" style={{ height: "calc(100vh - 100px)" }}>
        <DesktopLayout onSelect={setSelected} />
      </div>

      {/* Mobile/tablet: natural scroll with animated cards */}
      <div className="flex md:hidden flex-col">
        <MobileLayout onSelect={setSelected} />
      </div>

      {selected && <DetailView program={selected} onBack={() => setSelected(null)} />}
    </section>
  );
}
