import { siteData } from "@/data/content";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.95a8.28 8.28 0 004.84 1.55V7.07a4.85 4.85 0 01-1.07-.38z" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);
const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export default function Footer() {
  const { footer, college } = siteData;

  const socialLinks = [
    { href: footer.social.tiktok, icon: <TikTokIcon />, label: "TikTok" },
    { href: footer.social.facebook, icon: <FacebookIcon />, label: "Facebook" },
    { href: footer.social.telegram, icon: <TelegramIcon />, label: "Telegram" },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase().replace(/\s/g, ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative overflow-hidden" style={{ background: "#060e1f" }}>

      {/* Animated wave SVG */}
      <div className="relative overflow-hidden" style={{ height: "80px" }}>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 w-[200%] h-full"
          style={{
            animation: "waveShift 12s linear infinite",
            fill: "none",
          }}
        >
          <path
            d="M0 40 C180 10 360 70 540 40 C720 10 900 70 1080 40 C1260 10 1440 70 1440 40 L1440 0 L0 0 Z"
            fill="white"
            opacity="1"
          />
          <path
            d="M1440 40 C1620 10 1800 70 1980 40 C2160 10 2340 70 2520 40 C2700 10 2880 70 2880 40 L2880 0 L1440 0 Z"
            fill="white"
            opacity="1"
          />
        </svg>
      </div>

      {/* Gold separator */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent 0%, #D4AF37 30%, #D4AF37 70%, transparent 100%)", opacity: 0.25 }} />

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-14 pb-8">

        {/* Top: logo + tagline */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12 pb-12" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div>
            <img
              src="/logo.png"
              alt="SMBC"
              style={{ height: "48px", mixBlendMode: "screen", filter: "brightness(1.05)" }}
              className="mb-3"
            />
            <p className="text-white/30 text-xs leading-relaxed max-w-xs">{footer.tagline}</p>
          </div>

          {/* Social icons */}
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 flex items-center justify-center transition-all duration-300 group"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.35)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "#D4AF37";
                  el.style.borderColor = "rgba(212,175,55,0.5)";
                  el.style.background = "rgba(212,175,55,0.08)";
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "rgba(255,255,255,0.35)";
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                  el.style.background = "transparent";
                  el.style.transform = "translateY(0)";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/20 mb-5">Contact</p>
            <address className="not-italic space-y-3">
              <p className="text-sm text-white/40">{college.location}</p>
              <a
                href={`mailto:${college.email}`}
                className="block text-sm text-white/40 hover:text-[#D4AF37] transition-colors duration-300"
              >
                {college.email}
              </a>
              <a
                href={`tel:${college.phone}`}
                className="block text-sm text-white/40 hover:text-[#D4AF37] transition-colors duration-300"
              >
                {college.phone}
              </a>
            </address>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/20 mb-5">Navigation</p>
            <ul className="space-y-3">
              {footer.navPillars.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm text-white/35 hover:text-white transition-colors duration-300 text-left group flex items-center gap-2"
                  >
                    <span
                      className="inline-block w-0 h-px bg-[#D4AF37] transition-all duration-300 group-hover:w-4"
                    />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick download */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/20 mb-5">Resources</p>
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = "/admissions-guide-2026.pdf";
                a.download = "SMBC-Admissions-Guide-2026.pdf";
                a.click();
              }}
              className="flex items-start gap-3 group text-left"
            >
              <div
                className="w-8 h-8 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#D4AF37]"
                style={{ border: "1px solid rgba(212,175,55,0.25)", color: "#D4AF37" }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2v6M3 5l3 3 3-3M1 10h10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-white/40 group-hover:text-white transition-colors duration-300">
                  Admissions Guide 2026
                </p>
                <p className="text-xs text-white/20 mt-0.5">PDF Download</p>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col items-center gap-1 pt-6 text-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs text-white/25 tracking-widest uppercase">
            © 2026 SMBC. All rights reserved.
          </p>
          <p className="text-xs text-white/20 tracking-widest uppercase">
            Est. 2017 G.C
          </p>
          <p className="text-xs text-white/15 tracking-wider uppercase">
            Powered by Mereb Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
