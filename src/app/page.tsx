import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import OutcomesSection from "@/components/OutcomesSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import IndustriesSection from "@/components/IndustriesSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <OutcomesSection />
        <ServicesSection />
        <FeaturedWorkSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <IndustriesSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
