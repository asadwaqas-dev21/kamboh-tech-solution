import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const trustTech = [
    "Flutter",
    "Next.js",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "Django",
    "Claude Code",
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 text-center pt-32 pb-16 overflow-hidden bg-white">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Abstract Background"
        fill
        className="object-cover opacity-40 z-0 pointer-events-none"
        priority
      />
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none"></div>

      {/* Soft gradient orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[300px] bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] opacity-5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center w-full">
        {/* Eyebrow */}
        <div className="inline-flex items-center justify-center px-4 py-2 rounded-3xl sm:rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] mb-6 shadow-sm text-center">
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[var(--text-secondary)] uppercase leading-relaxed">
            Software Engineering • AI Automation • Digital Growth
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-bold text-[var(--text-primary)] leading-[1.15] mb-6 tracking-tight px-2">
          Build smarter software.<br className="hidden md:block" /> Automate more. Grow faster.
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] font-light max-w-3xl leading-relaxed mb-10 text-center px-4 sm:px-0">
          Kamboh Tech Solutions helps you build smarter software and automate more of your business operations so you can grow faster. We design and develop high-performance mobile applications, modern Next.js websites, reliable backend systems, and technically sound, results-focused SEO.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-14 w-full sm:w-auto px-4 sm:px-0">
          <Link
            href="/contact"
            className="w-full sm:w-auto btn-primary shadow-lg hover:shadow-xl group"
          >
            Discuss Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto btn-ghost"
          >
            Explore Our Services
          </Link>
        </div>

        {/* Trust Line */}
        <div className="flex flex-col items-center px-4">
          <p className="text-xs sm:text-sm font-medium text-[var(--text-muted)] mb-4 text-center">Technologies we work with:</p>
          <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-3 md:gap-4 max-w-3xl">
            {trustTech.map((tech, index) => (
              <div key={tech} className="flex items-center gap-2 md:gap-4">
                <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] tracking-wide whitespace-nowrap">{tech}</span>
                {index < trustTech.length - 1 && (
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[var(--border)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
