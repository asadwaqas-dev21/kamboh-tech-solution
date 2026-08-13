import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Frontend Development | Kamboh Tech Solutions',
  description: 'Craft beautiful, responsive, and highly interactive user interfaces that engage and convert users.',
};

export default function FrontendPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Frontend Engineering"
        title="Interfaces that users love."
        description="We build fast, accessible, and stunning user interfaces using modern frameworks like React and Next.js, ensuring your users get the best experience on any device."
        primaryCta={{ label: "Discuss Your UI/UX", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-frontend.jpg"
              alt="Frontend Development abstract illustration"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
        </div>
      </PageHero>

      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Our Frontend Approach</h2>
            <p className="text-lg text-[var(--text-secondary)]">We focus on performance, aesthetics, and accessibility.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="React & Next.js" description="Building dynamic, SEO-friendly, and blazing-fast applications using the industry standard stack." />
            <BentoCard title="Responsive Design" description="Flawless layouts that adapt perfectly to mobile phones, tablets, and large desktop screens." />
            <BentoCard title="Modern CSS" description="Utilizing Tailwind CSS and modern styling architectures for maintainable and pixel-perfect designs." />
            <BentoCard title="Smooth Animations" description="Adding subtle micro-interactions and fluid animations to bring your product to life." />
            <BentoCard title="Accessibility (a11y)" description="Ensuring your application is usable by everyone, complying with WCAG standards." />
            <BentoCard title="Performance Optimization" description="Minimizing bundle sizes, optimizing images, and ensuring high Core Web Vitals scores." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Ready to elevate your user experience?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Start Your Frontend Project
        </a>
      </section>
    </main>
  );
}
