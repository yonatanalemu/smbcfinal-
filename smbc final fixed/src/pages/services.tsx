import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";

const services = [
  {
    category: "Corporate Banking",
    items: [
      { title: "Corporate Lending", desc: "Flexible credit solutions tailored to the scale and ambition of your organization." },
      { title: "Treasury Management", desc: "Comprehensive cash and liquidity management to optimize working capital." },
      { title: "Trade Finance", desc: "End-to-end support for international trade flows and supply chain financing." },
    ],
  },
  {
    category: "Investment Banking",
    items: [
      { title: "Mergers & Acquisitions", desc: "Strategic advisory on acquisitions, divestitures, and corporate restructuring." },
      { title: "Capital Markets", desc: "Equity and debt capital raising, underwriting, and distribution." },
      { title: "Structured Finance", desc: "Innovative financing structures for complex transactions and special situations." },
    ],
  },
  {
    category: "Wealth & Asset Management",
    items: [
      { title: "Private Wealth", desc: "Personalized wealth planning and investment management for high-net-worth individuals." },
      { title: "Institutional Asset Management", desc: "Disciplined investment strategies across public and private asset classes." },
      { title: "Fiduciary Services", desc: "Trustee and custodial services for estates, foundations, and family offices." },
    ],
  },
];

export default function Services() {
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
              What We Offer
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Comprehensive Financial Services
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              From corporate banking to wealth management, our services are designed to meet the most demanding requirements of clients across industries and geographies.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-5xl mx-auto space-y-16">
            {services.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-border" />
                  <p
                    className="text-xs font-semibold uppercase tracking-widest whitespace-nowrap"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {group.category}
                  </p>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {group.items.map((svc) => (
                    <div
                      key={svc.title}
                      className="p-7 rounded-lg border border-border bg-card hover:shadow-md transition-shadow"
                    >
                      <h3 className="font-serif text-lg font-bold mb-3" style={{ color: "var(--color-navy)" }}>
                        {svc.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{svc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          className="py-16 px-6 text-white text-center"
          style={{ background: "var(--color-navy)" }}
        >
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-4">Speak with a specialist</h2>
            <p className="text-white/70 mb-8">
              Our team is ready to discuss the right solution for your organization.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded px-8 py-3 text-sm font-semibold bg-white hover:bg-white/90 transition-colors"
              style={{ color: "var(--color-navy-dark)" }}
            >
              Contact Us
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
