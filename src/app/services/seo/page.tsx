import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'SEO Services | Kamboh Tech Solutions',
  description: 'Data-driven search engine optimization to maximize your digital visibility, drive organic traffic, and grow your business.',
};

export default function SEOPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Digital Growth"
        title="Be found by the right people."
        description="We implement data-driven, technically sound Search Engine Optimization strategies to elevate your rankings, increase organic traffic, and drive sustainable business growth."
        primaryCta={{ label: "Get a Free SEO Audit", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-seo.jpg"
              alt="SEO Services abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Our SEO Methodology</h2>
            <p className="text-lg text-[var(--text-secondary)]">No gimmicks. Just solid technical foundations and strategic content.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="Technical SEO" description="Site speed optimization, XML sitemaps, structured data, and resolving crawl errors." />
            <BentoCard title="On-Page Optimization" description="Optimizing meta tags, headings, URL structures, and internal linking for maximum relevance." />
            <BentoCard title="Keyword Strategy" description="Deep research to find high-intent, low-competition keywords that your target audience is searching for." />
            <BentoCard title="Content Strategy" description="Creating high-quality, authoritative content that answers user queries and earns backlinks." />
            <BentoCard title="Local SEO" description="Optimizing your Google Business Profile and local citations to capture regional traffic." />
            <BentoCard title="Performance Analytics" description="Transparent reporting on rankings, traffic, and conversions using Google Analytics and Search Console." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Want to dominate the search results?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Start Your SEO Campaign
        </a>
      </section>
    </main>
  );
}
