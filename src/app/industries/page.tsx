import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Industries We Serve | Kamboh Tech Solutions',
  description: 'Specialized software engineering and digital solutions tailored for healthcare, fintech, e-commerce, and logistics.',
};

export default function IndustriesPage() {
  const industries = [
    {
      title: 'Healthcare',
      description: 'HIPAA-compliant telemedicine platforms, patient management systems, and medical data integration architectures.',
    },
    {
      title: 'FinTech & Banking',
      description: 'Highly secure financial applications, payment gateways, and banking APIs with robust transaction handling.',
    },
    {
      title: 'E-Commerce & Retail',
      description: 'Scalable storefronts, high-conversion mobile shopping apps, and custom inventory management platforms.',
    },
    {
      title: 'Logistics & Supply Chain',
      description: 'Real-time tracking dashboards, fleet management mobile apps, and route optimization automation.',
    },
    {
      title: 'Real Estate',
      description: 'Property listing portals, CRM integrations for agents, and virtual tour applications.',
    },
    {
      title: 'Education (EdTech)',
      description: 'Learning management systems (LMS), student portals, and interactive e-learning mobile applications.',
    }
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Industries"
        title="Solutions built for your specific sector."
        description="We understand that every industry has unique regulatory requirements, user behaviors, and operational challenges. We build specialized software that fits your world."
        primaryCta={{ label: "Discuss Your Industry Needs", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/industries-visual.jpg"
              alt="Industries We Serve abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Sectors We Empower</h2>
            <p className="text-lg text-[var(--text-secondary)]">Deep domain expertise combined with cutting-edge engineering.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry) => (
              <div key={industry.title} className="h-full p-8 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl hover:border-[var(--brand-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--brand-primary)]/10 flex flex-col">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 transition-colors">
                  {industry.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed flex-grow">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Don't see your industry listed?
        </h2>
        <p className="text-lg text-[var(--text-secondary)] mb-10">
          Our core engineering principles apply across all domains. We learn fast and adapt to any specialized requirements.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Let's Talk About Your Business
        </Link>
      </section>
    </main>
  );
}
