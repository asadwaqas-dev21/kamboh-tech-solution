import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Web Application Development | Kamboh Tech Solutions',
  description: 'Scalable, secure, and fast web applications using Next.js and full-stack architectures designed to solve complex business problems.',
};

export default function WebAppPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Web Engineering"
        title="Powerful web apps for modern businesses."
        description="We build scalable, secure, and blazing-fast web applications using Next.js and robust full-stack architectures to solve your most complex business challenges."
        primaryCta={{ label: "Discuss Your Web App", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-webapp.jpg"
              alt="Web Application Development abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Web Solutions We Build</h2>
            <p className="text-lg text-[var(--text-secondary)]">From internal tools to global SaaS platforms.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="SaaS Platforms" description="Multi-tenant architectures with subscription billing, complex user roles, and scalable infrastructure." />
            <BentoCard title="Custom ERP/CRM Systems" description="Tailored internal tools to manage your data, inventory, customers, and business processes." />
            <BentoCard title="Next.js & React" description="Leveraging Server-Side Rendering (SSR) and Static Site Generation (SSG) for unmatched performance." />
            <BentoCard title="E-Commerce Solutions" description="Custom storefronts and complex checkout flows integrated with Stripe, Shopify, or custom backends." />
            <BentoCard title="Progressive Web Apps" description="Web applications that look, feel, and function like native mobile apps, complete with offline support." />
            <BentoCard title="Cloud-Native Architecture" description="Designed from day one to scale automatically on modern cloud providers." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Have a complex web project in mind?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Let's Build It
        </a>
      </section>
    </main>
  );
}
