import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Backend & API Development | Kamboh Tech Solutions',
  description: 'Build scalable, secure, and lightning-fast server-side architectures that power your digital products.',
};

export default function BackendPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Backend Engineering"
        title="Robust architecture for scalable apps."
        description="We design and build secure, high-performance backend systems and APIs that handle complex logic, heavy traffic, and massive data seamlessly."
        primaryCta={{ label: "Discuss Your Architecture", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-backend.jpg"
              alt="Backend and API Development abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Our Backend Expertise</h2>
            <p className="text-lg text-[var(--text-secondary)]">From database design to cloud deployment, we cover the entire backend stack.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="Custom API Design" description="RESTful and GraphQL APIs built for speed, security, and developer-friendly integration." />
            <BentoCard title="Database Architecture" description="Optimized SQL (PostgreSQL, MySQL) and NoSQL (MongoDB, Firebase) database modeling." />
            <BentoCard title="Cloud Infrastructure" description="Scalable deployment on AWS, Google Cloud, or Azure using modern DevOps practices." />
            <BentoCard title="Authentication & Security" description="Implementation of OAuth, JWT, Role-Based Access Control, and data encryption." />
            <BentoCard title="Microservices" description="Decoupled architectures that allow your application to scale individual components efficiently." />
            <BentoCard title="Performance Optimization" description="Caching strategies, query optimization, and load balancing for high-traffic environments." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Need a stronger foundation for your software?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Let's Talk Backend
        </a>
      </section>
    </main>
  );
}
