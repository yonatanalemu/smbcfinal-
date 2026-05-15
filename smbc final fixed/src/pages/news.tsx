import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  {
    date: "May 2026",
    category: "Corporate",
    title: "SMBC Reports Record First-Quarter Results",
    excerpt:
      "SMBC Group has announced record first-quarter earnings, driven by strong performance across its global markets and corporate banking divisions.",
  },
  {
    date: "April 2026",
    category: "Advisory",
    title: "SMBC Advises on $4.2B Cross-Border Acquisition",
    excerpt:
      "Our investment banking team served as lead financial advisor on one of the year's largest cross-border transactions, demonstrating our global M&A capabilities.",
  },
  {
    date: "March 2026",
    category: "Sustainability",
    title: "SMBC Commits to Net-Zero by 2040",
    excerpt:
      "We have announced an accelerated sustainability roadmap, including a commitment to achieve net-zero emissions across our global operations by 2040.",
  },
  {
    date: "February 2026",
    category: "Markets",
    title: "New Structured Finance Platform Launched",
    excerpt:
      "SMBC has launched a next-generation structured finance platform, enabling faster and more transparent deal structuring for institutional clients.",
  },
  {
    date: "January 2026",
    category: "Wealth",
    title: "Private Wealth Division Surpasses $500B AUM",
    excerpt:
      "Our private wealth management division has reached a significant milestone, surpassing $500 billion in assets under management for the first time.",
  },
  {
    date: "December 2025",
    category: "Community",
    title: "SMBC Foundation Awards $20M in Grants",
    excerpt:
      "The SMBC Foundation has awarded $20 million in grants to nonprofit organizations focused on financial literacy, education, and community development.",
  },
];

const categoryColors: Record<string, string> = {
  Corporate: "bg-blue-100 text-blue-800",
  Advisory: "bg-purple-100 text-purple-800",
  Sustainability: "bg-green-100 text-green-800",
  Markets: "bg-amber-100 text-amber-800",
  Wealth: "bg-indigo-100 text-indigo-800",
  Community: "bg-rose-100 text-rose-800",
};

export default function News() {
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
              Latest Updates
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
              News &amp; Insights
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Stay current with the latest developments, transactions, and perspectives from SMBC.
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="py-16 px-6 bg-background">
          <div className="max-w-4xl mx-auto space-y-5">
            {articles.map((a) => (
              <article
                key={a.title}
                className="p-7 rounded-lg border border-border bg-card hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[a.category] ?? "bg-gray-100 text-gray-700"}`}
                  >
                    {a.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{a.date}</span>
                </div>
                <h2 className="font-serif text-xl font-bold mb-3" style={{ color: "var(--color-navy)" }}>
                  {a.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
