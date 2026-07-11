import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FounderSection from "@/components/FounderSection";
import StatsSection from "@/components/StatsSection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "About Us | Kamboh Tech Solutions",
  description: "Learn about our mission to build lean, powerful, and scalable technology solutions.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32">
        {/* About Header */}
        <div className="bg-[#fafcff] pb-24 relative overflow-hidden">
          {/* Soft Mesh Gradient Background */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0ea5e9]/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply translate-x-1/3 -translate-y-1/4" />
          <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-[#38bdf8]/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply -translate-x-1/3" />
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10 pt-10">
            <div className="flex items-center justify-center gap-3 text-[#0ea5e9] text-[13px] font-bold tracking-widest uppercase mb-6">
              <span className="w-8 h-[1px] bg-[#0ea5e9]"></span>
              // Our Story
              <span className="w-8 h-[1px] bg-[#0ea5e9]"></span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-gray-900 leading-[1.1] mb-8 tracking-tight max-w-4xl mx-auto">
              Technology should <span className="text-[#0ea5e9]">accelerate</span> your business, not complicate it.
            </h1>
            <p className="text-[17px] text-gray-600 leading-relaxed max-w-2xl mx-auto">
              At Kamboh Tech Solutions, we believe in cutting through the noise. We build scalable, high-performance web and mobile applications that solve real-world business challenges. You aren't just getting a vendor; you're getting a dedicated technical partner.
            </p>
          </div>
        </div>

        {/* Reusing existing sections for a cohesive story */}
        <StatsSection />
        <FounderSection />
        <ReviewsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
