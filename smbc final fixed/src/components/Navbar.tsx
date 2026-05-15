import { useState, useEffect } from "react";
import { siteData } from "@/data/content";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const target = id.toLowerCase().replace(/\s/g, "");
    setTimeout(() => {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 350 : 0);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(10,22,40,0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,175,55,0.12)" : "none",
          padding: scrolled ? "0" : "0",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-500"
          style={{ height: scrolled ? "60px" : "76px" }}
        >
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8">
            {siteData.nav.links.slice(0, 2).map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Centered Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
            aria-label="Home"
          >
            <img
              src="/logo.png"
              alt="SMBC"
              className="transition-all duration-500 select-none"
              style={{
                height: scrolled ? "38px" : "52px",
                width: "auto",
                mixBlendMode: "screen",
                filter: "brightness(1.05)",
              }}
            />
          </button>

          {/* Right nav + hamburger */}
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-8">
              {siteData.nav.links.slice(2).map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-200 relative group"
                >
                  {link}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex flex-col gap-[5px] p-2 group"
            >
              <span className="block h-[1px] w-6 bg-white transition-all duration-300 group-hover:bg-[#D4AF37]" />
              <span className="block h-[1px] w-4 bg-white transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:w-6" />
              <span className="block h-[1px] w-6 bg-white transition-all duration-300 group-hover:bg-[#D4AF37]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <div
        className="fixed inset-0 z-[100] flex flex-col transition-all duration-400"
        style={{
          background: "#0a1628",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
          transition: "opacity 0.35s ease, transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Gold top line */}
        <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }} />

        {/* Header row */}
        <div className="flex items-center justify-between px-8 py-5">
          <img src="/logo.png" alt="SMBC" style={{ height: "42px", mixBlendMode: "screen" }} />
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-[#D4AF37] transition-colors duration-300 group"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/50 group-hover:text-[#D4AF37] transition-colors">
              <path d="M13 3L3 13M3 3l10 10" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 flex flex-col justify-center px-8 md:px-20">
          {siteData.nav.links.map((link, i) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left py-4 border-b border-white/5 group flex items-center justify-between"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateX(0)" : "translateX(-16px)",
                transition: `opacity 0.4s ease ${i * 70 + 150}ms, transform 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 70 + 150}ms`,
              }}
            >
              <div className="flex items-center gap-6">
                <span className="text-xs text-white/20 font-mono">0{i + 1}</span>
                <span
                  className="font-serif font-bold text-white/80 group-hover:text-white transition-colors duration-300"
                  style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)" }}
                >
                  {link}
                </span>
              </div>
              <svg
                width="20" height="20" viewBox="0 0 20 20" fill="none"
                stroke="#D4AF37" strokeWidth="1.2"
                className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-6px] group-hover:translate-x-0"
              >
                <path d="M4 10h12M12 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </nav>

        {/* Bottom college name */}
        <div
          className="px-8 md:px-20 py-5 border-t border-white/5"
          style={{ opacity: menuOpen ? 1 : 0, transition: "opacity 0.4s ease 500ms" }}
        >
          <p className="text-xs text-white/20 tracking-widest uppercase">Sitti Medical and Business College 2026</p>
        </div>
      </div>
    </>
  );
}
