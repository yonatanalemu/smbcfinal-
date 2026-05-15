import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AcademicsSection from "@/components/AcademicsSection";
import PurposeValues from "@/components/PurposeValues";
import AdmissionsHub from "@/components/AdmissionsHub";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AcademicsSection />
      <PurposeValues />
      <AdmissionsHub />
      <Footer />
    </div>
  );
}
