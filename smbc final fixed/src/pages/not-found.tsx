import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-32 px-6 text-center">
        <div>
          <p className="font-serif text-8xl font-bold mb-4" style={{ color: "var(--color-navy)" }}>
            404
          </p>
          <h1 className="font-serif text-2xl font-bold text-foreground mb-3">Page Not Found</h1>
          <p className="text-muted-foreground mb-8 max-w-sm mx-auto text-sm leading-relaxed">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            style={{ background: "var(--color-navy)" }}
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
