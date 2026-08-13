import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { FeatureBlock } from '@/components/ui/FeatureBlock';
import { Timeline } from '@/components/ui/Timeline';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Kamboh Tech Solutions | Mobile & Web Development',
  description: 'Learn how Kamboh Tech Solutions approaches mobile apps, Next.js websites, integrations, automation, and practical digital growth.',
  // Removing robots: { index: false } as this page is now ready for indexing
};

export default function AboutPage() {
  const capabilities = [
    'Flutter mobile applications',
    'Next.js websites and web applications',
    'Responsive frontend development',
    'Firebase and Supabase integration',
    'PostgreSQL data workflows',
    'Basic Django REST API services',
    'REST API integration',
    'Google Play deployment support',
    'Vercel and Netlify deployment',
    'Custom-domain configuration',
    'Business automation',
    'Technical and on-page SEO'
  ];

  const timelineSteps = [
    {
      number: '2020',
      title: 'Development Journey & Education',
      description: 'Started foundational learning in mobile and web development, focusing on cross-platform technologies and modern frontend frameworks.',
    },
    {
      number: '2022',
      title: 'First Production Applications',
      description: 'Delivered initial Flutter applications, connecting mobile interfaces with reliable backend databases and APIs for real-world use cases.',
    },
    {
      number: '2024',
      title: 'Expansion into Next.js',
      description: 'Expanded capabilities to include Next.js and full-stack product delivery, bridging the gap between mobile applications and comprehensive web platforms.',
    },
    {
      number: 'Now',
      title: 'Growth of Kamboh Tech Solutions',
      description: 'Providing dedicated engineering services for startups and growing businesses, focusing on practical outcomes without unnecessary complexity.',
    }
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="About Kamboh Tech Solutions"
        title="A practical technology partner for growing businesses."
        description="We build mobile applications, modern web experiences, connected systems, and automation around real business needs."
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border)] shadow-2xl flex items-center justify-center p-8">
            <div className="grid grid-cols-2 gap-4 w-full h-full opacity-80">
              <div className="bg-[#0F172A] rounded-xl border border-[var(--border)]/30 animate-pulse"></div>
              <div className="bg-[var(--primary)]/20 rounded-xl border border-[var(--border)]/30"></div>
              <div className="bg-[#0F172A] rounded-xl border border-[var(--border)]/30 row-span-2"></div>
              <div className="bg-cyan-500/10 rounded-xl border border-[var(--border)]/30"></div>
              <div className="bg-[#0F172A] rounded-xl border border-[var(--border)]/30"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="px-6 py-3 bg-[var(--bg-primary)]/90 backdrop-blur border border-[var(--border)] rounded-full shadow-xl">
                 <span className="text-[var(--primary)] font-semibold tracking-wide uppercase text-sm">Flutter • Next.js • Firebase • PostgreSQL</span>
              </div>
            </div>
        </div>
      </PageHero>

      {/* Our Story & Mission */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-[var(--text-secondary)] leading-relaxed">
              <p>
                Kamboh Tech Solutions was created to help businesses move from ideas and manual processes to usable digital products.
              </p>
              <p>
                Our work combines cross-platform mobile development, Next.js frontend development, Firebase and Supabase integrations, basic Django REST services, deployment support, automation, and practical SEO.
              </p>
              <p>
                Rather than recommending unnecessary complexity, we focus on the smallest reliable solution that addresses the real problem and leaves room for future improvement.
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-6">Our Mission</h2>
            <div className="bg-[var(--bg-primary)] border border-[var(--border)] rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-4 leading-tight">
                Make useful technology more accessible to growing businesses.
              </h3>
              <p className="text-lg text-[var(--text-secondary)]">
                We aim to deliver digital products that are understandable, maintainable, and connected to clear business outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">How We Work</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <BentoCard
            title="Understand Before Building"
            description="We begin with users, workflows, and the problem—not a preferred tool."
          />
          <BentoCard
            title="Keep the Scope Clear"
            description="Features, responsibilities, assumptions, and priorities should be visible before development begins."
          />
          <BentoCard
            title="Build for Real Use"
            description="Interfaces, errors, responsiveness, data flow, and deployment matter as much as appearance."
          />
          <BentoCard
            title="Improve Through Feedback"
            description="Products should evolve based on actual use and verified needs."
          />
          <BentoCard
            title="Communicate Honestly"
            description="We do not promise unsupported results or present experience we cannot demonstrate."
          />
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-24 bg-[#0A1628] border-y border-[var(--border)] px-6">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Core Capabilities</h2>
        </div>
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="bg-[#0F172A] border border-[var(--border)]/30 rounded-xl p-4 flex items-center">
              <svg className="w-5 h-5 text-[var(--primary)] mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-slate-300 text-sm font-medium">{cap}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <FeatureBlock
          title="Asad Waqas"
          eyebrow="Founder"
          description="Asad works across Flutter mobile development, Next.js frontend development, Firebase, Supabase, PostgreSQL, REST API integration, debugging, deployment, and Google Play publishing. He also has foundational experience with Python, Django, and Django REST Framework."
        >
          <div className="aspect-square bg-[#0F172A] rounded-xl flex items-center justify-center text-slate-500 overflow-hidden relative">
            {/* Ideally replace with real photograph */}
            <div className="absolute inset-0 opacity-20 bg-gradient-to-tr from-[var(--primary)] to-cyan-400"></div>
            <span className="z-10 font-semibold tracking-widest uppercase">Professional Photo</span>
          </div>
        </FeatureBlock>
      </section>

      {/* Company Timeline */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-16 text-center">Company Timeline</h2>
          <Timeline steps={timelineSteps} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Let’s build a solution around your actual business needs.
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Meet With Our Team
        </a>
      </section>
    </main>
  );
}
