import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const team = [
  { name: "James Harrington", role: "Chief Executive Officer" },
  { name: "Yuki Tanaka", role: "Chief Financial Officer" },
  { name: "Sarah Okonkwo", role: "Chief Operating Officer" },
  { name: "Michael Chen", role: "Head of Global Markets" },
];

const timeline = [
  { year: "1974", event: "Founded in Tokyo with a commitment to client-first banking." },
  { year: "1985", event: "Expanded operations to North America and Europe." },
  { year: "1999", event: "Listed on global exchanges; became a top-10 global financial institution." },
  { year: "2012", event: "Reached $1 trillion in assets under management." },
  { year: "2024", event: "Celebrating 50 years of trust, excellence, and global reach." },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Hero */}
        <section
          className="text-white py-24 px-6"
          style={{ background: "linear-gradient(135deg, var(--color-navy-dark) 0%, var(--color-navy) 100%)" }}
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
              About SMBC
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Five Decades of<br />Unwavering Trust
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Since 1974, SMBC has built enduring relationships with institutions, governments, and individuals across the globe — guided by integrity, expertise, and a relentless commitment to client success.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Our Story</p>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-5">
                A Legacy Built on Principle
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                SMBC was founded on a simple belief: that financial institutions should earn their clients' trust every single day. That belief has guided every decision we've made over the past five decades.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From a single office in Tokyo, we have grown into a global organization with operations spanning more than 120 countries — but our core commitment has never changed.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Our Mission</p>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-5">
                Empowering Progress
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We exist to help our clients navigate complexity, seize opportunity, and build lasting prosperity. Whether advising a sovereign wealth fund or a growing enterprise, we bring the same depth of expertise and care.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is not merely financial — it is to contribute meaningfully to the communities and economies we serve.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 px-6 bg-secondary/40 border-y border-border">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">History</p>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12">Our Journey</h2>
            <div className="space-y-0">
              {timeline.map((t, i) => (
                <div key={t.year} className="flex gap-8 items-start">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                      style={{ background: "var(--color-navy)" }}
                    />
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 mt-1" style={{ background: "var(--color-navy)", opacity: 0.2, minHeight: 40 }} />
                    )}
                  </div>
                  <div className="pb-10">
                    <p className="font-serif text-lg font-bold mb-1" style={{ color: "var(--color-navy)" }}>{t.year}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Leadership</p>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-10">Executive Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {team.map((m) => (
                <div
                  key={m.name}
                  className="p-6 rounded-lg border border-border bg-card hover:shadow-sm transition-shadow"
                >
                  <div
                    className="w-12 h-12 rounded-full mb-4 flex items-center justify-center text-white font-serif font-bold text-lg"
                    style={{ background: "var(--color-navy)" }}
                  >
                    {m.name.charAt(0)}
                  </div>
                  <p className="font-semibold text-foreground">{m.name}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
