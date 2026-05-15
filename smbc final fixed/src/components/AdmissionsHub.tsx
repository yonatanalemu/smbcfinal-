import { useState, useRef, useEffect } from "react";
import { siteData } from "@/data/content";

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

export default function AdmissionsHub() {
  const [open, setOpen] = useState(false);
  const { admissions } = siteData;
  const sectionRef = useReveal();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = admissions.cardB.file;
    a.download = "SMBC-Admissions-Guide-2026.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <>
      {/* Section */}
      <section
        id="admissions"
        className="relative overflow-hidden"
        style={{ background: "#0a1628" }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px,transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gold radial */}
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 70% at 50% 100%, rgba(212,175,55,0.07) 0%, transparent 70%)" }}
        />

        <div ref={sectionRef} className="reveal relative z-10 max-w-5xl mx-auto px-6 md:px-10 py-24 text-center">

          <span className="section-label justify-center flex">Secure Your Future</span>

          <h2
            className="font-serif font-bold text-white leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            {admissions.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}
          </h2>

          <div className="mb-10" />

          {/* Timeline */}
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-0 mb-14 max-w-lg mx-auto">
            {admissions.timeline.map((t, i) => (
              <div key={t.date} className="flex-1 relative flex flex-col items-center py-5 px-4" style={{ borderTop: "1px solid rgba(212,175,55,0.2)" }}>
                {i < admissions.timeline.length - 1 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:block h-px w-4 bg-[#D4AF37] opacity-20" />
                )}
                <div className="w-2 h-2 rounded-full mb-3" style={{ background: "#D4AF37" }} />
                <p className="text-xs text-white/30 uppercase tracking-widest mb-1" style={{ fontSize: "0.6rem" }}>{t.date}</p>
                <p className="text-sm font-semibold text-white/60">{t.event}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="btn-gold"
            >
              Open Admissions Hub
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-[#D4AF37] transition-colors duration-300"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 2v7M4 6l3 3 3-3M2 11h10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download Guide Directly
            </button>
          </div>
        </div>
      </section>

      {/* Full-screen overlay */}
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        style={{
          background: open ? "rgba(10,22,40,0.95)" : "transparent",
          backdropFilter: open ? "blur(24px)" : "none",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity 0.4s ease, backdrop-filter 0.4s ease, background 0.4s ease",
        }}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
      >
        <div
          className="relative w-full max-w-2xl"
          style={{
            transform: open ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
            transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.45s ease",
            opacity: open ? 1 : 0,
          }}
        >
          {/* Gold top line */}
          <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />

          {/* Panel */}
          <div style={{ background: "#0d1f45", border: "1px solid rgba(212,175,55,0.15)" }}>

            {/* Close */}
            <div className="flex items-center justify-between px-8 pt-6 pb-0">
              <img src="/logo.png" alt="SMBC" style={{ height: "34px", mixBlendMode: "screen" }} />
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center border border-white/10 hover:border-[#D4AF37] transition-colors duration-300 group"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/40 group-hover:text-[#D4AF37] transition-colors">
                  <path d="M10 2L2 10M2 2l8 8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Header */}
            <div className="text-center px-8 py-8">
              <span className="section-label justify-center flex mb-3">Admissions 2026</span>
              <h3
                className="font-serif font-bold text-white mb-2 leading-tight"
                style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)" }}
              >
                {admissions.title.split("\n").map((l, i) => <span key={i} className="block">{l}</span>)}
              </h3>
              <p className="text-white/35 text-xs uppercase tracking-widest mt-2">{admissions.status || ""}</p>
            </div>

            {/* Single card — PDF Download */}
            <div className="px-8 pb-8">
              <div
                className="relative group cursor-pointer transition-all duration-350 p-8"
                style={{ border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)" }}
                onClick={handleDownload}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.4)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(212,175,55,0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                }}
              >
                {/* Gold left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5" style={{ background: "#D4AF37" }} />

                <div className="flex items-start gap-5">
                  {/* Doc icon */}
                  <div
                    className="w-12 h-14 shrink-0 flex items-center justify-center relative"
                    style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.2)" }}
                  >
                    <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="#D4AF37" strokeWidth="1.3">
                      <path d="M12 1H3a2 2 0 00-2 2v18a2 2 0 002 2h14a2 2 0 002-2V8z" />
                      <path d="M12 1v7h7" />
                      <path d="M6 14h8M6 18h5" strokeLinecap="round" />
                    </svg>
                    <div
                      className="absolute -bottom-1 -right-1 w-5 h-5 flex items-center justify-center"
                      style={{ background: "#D4AF37" }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#0a1628" strokeWidth="1.5">
                        <path d="M5 2v5M3 5l2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <p className="section-label mb-1" style={{ fontSize: "0.6rem" }}>Official Document</p>
                    <h4 className="font-serif font-bold text-white text-lg mb-2">{admissions.cardB.title}</h4>
                    <p className="text-white/45 text-sm leading-relaxed mb-5">{admissions.cardB.body}</p>
                    <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.15em] group-hover:gap-3 transition-all duration-300">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 2v7M4 6l3 3 3-3M2 11h10" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {admissions.cardB.cta}
                    </div>
                  </div>
                </div>

                <p className="text-white/20 text-xs mt-5 leading-relaxed border-t border-white/5 pt-4">
                  PDF automatically downloads to your device. Contains all entry requirements, program details, and application steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
