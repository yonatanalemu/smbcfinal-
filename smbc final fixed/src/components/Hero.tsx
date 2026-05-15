import { useEffect, useRef } from "react";
import { siteData } from "@/data/content";

export default function Hero() {
  const { hero } = siteData;
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return;
      parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.3}px) scale(1.06)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center text-white overflow-hidden"
      style={{ minHeight: "100svh" }}
    >
      {/* Parallax campus photo */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: "url('/campus.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          transform: "scale(1.06)",
        }}
      />

      {/* Layered overlays */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(10,22,40,0.65) 0%, rgba(10,22,40,0.3) 45%, rgba(10,22,40,0.75) 100%)" }}
      />
      <div className="absolute inset-0" style={{ background: "rgba(30,58,138,0.18)" }} />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, rgba(10,22,40,0.5) 100%)" }}
      />

      {/* Content — no logo here, it lives in the navbar only */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-4xl mx-auto pt-24 pb-28">

        {/* Gold separator line */}
        <div className="animate-fade-in delay-100 flex items-center gap-4 mb-8">
          <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span
            className="text-[#D4AF37] font-semibold uppercase tracking-[0.35em]"
            style={{ fontSize: "clamp(0.55rem, 1.5vw, 0.7rem)" }}
          >
            Est. 2017 · Dire Dawa, Ethiopia
          </span>
          <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-200 font-serif font-bold text-white leading-[1.08] mb-5"
          style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)", letterSpacing: "-0.015em" }}
        >
          {hero.title.split("\n").map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h1>

        {/* Subtext */}
        <p
          className="animate-fade-up delay-300 text-white/65 font-light leading-relaxed mb-10 max-w-[600px]"
          style={{ fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)" }}
        >
          {hero.subtext}
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-400 flex flex-col sm:flex-row gap-4 items-center">
          <button className="btn-ghost" onClick={() => scrollTo("admissions")}>
            <span>{hero.primaryCTA.label}</span>
          </button>
          <button
            onClick={() => scrollTo("academics")}
            className="flex items-center gap-2 text-white/55 hover:text-[#D4AF37] transition-colors duration-300"
            style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            {hero.secondaryCTA.label}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 7h8M8 4l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats strip — pinned to bottom */}
      <div
        className="animate-fade-in delay-500 absolute bottom-0 left-0 right-0 grid grid-cols-4"
        style={{ background: "rgba(10,22,40,0.72)", backdropFilter: "blur(14px)", borderTop: "1px solid rgba(212,175,55,0.13)" }}
      >
        {[
          { n: "2017", label: "Founded" },
          { n: "9", label: "Programs" },
          { n: "4+", label: "Years" },
          { n: "100%", label: "Industry-Aligned" },
        ].map((s, i) => (
          <div
            key={s.label}
            className="py-4 flex flex-col items-center gap-0.5"
            style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
          >
            <span
              className="font-serif font-bold text-[#D4AF37]"
              style={{ fontSize: "clamp(0.9rem, 2.5vw, 1.4rem)", lineHeight: 1 }}
            >
              {s.n}
            </span>
            <span
              className="text-white/35 uppercase tracking-widest"
              style={{ fontSize: "clamp(0.45rem, 1vw, 0.6rem)" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll indicator — desktop only */}
      <div
        className="absolute right-6 bottom-24 hidden lg:flex flex-col items-center gap-2"
        style={{ animation: "float 2.5s ease-in-out infinite" }}
      >
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1">
          <rect x="1" y="1" width="14" height="20" rx="7" />
          <circle cx="8" cy="6" r="1.5" fill="rgba(212,175,55,0.6)" stroke="none" />
        </svg>
      </div>
    </section>
  );
}
