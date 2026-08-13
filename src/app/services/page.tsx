import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services | Kamboh Tech Solutions',
  description: 'Comprehensive software engineering, AI automation, and digital growth services tailored to your business needs.',
};

export default function ServicesPage() {
  const services = [
    {
      title: 'Mobile App Development',
      description: 'High-performance iOS and Android applications built with modern frameworks like Flutter.',
      href: '/services/mobile-app-development'
    },
    {
      title: 'Web Application Development',
      description: 'Scalable, secure, and fast web applications using Next.js and full-stack architectures.',
      href: '/services/web-application-development'
    },
    {
      title: 'Frontend Development',
      description: 'Engaging, responsive, and intuitive user interfaces that deliver exceptional user experiences.',
      href: '/services/frontend-development'
    },
    {
      title: 'Backend & API Development',
      description: 'Robust server-side architecture, secure APIs, and seamless database integrations.',
      href: '/services/backend-api-development'
    },
    {
      title: 'AI & Business Automation',
      description: 'Intelligent automation of workflows and customer interactions using advanced AI models.',
      href: '/services/ai-automation'
    },
    {
      title: 'Claude Code Development',
      description: 'Cutting-edge AI-assisted development utilizing Claude models for rapid iteration.',
      href: '/services/claude-code-development'
    },
    {
      title: 'SEO Services',
      description: 'Data-driven search engine optimization to maximize your digital visibility and organic growth.',
      href: '/services/seo'
    }
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Our Services"
        title="Engineering and growth under one roof."
        description="We combine deep technical expertise with strategic insight to build solutions that not only work flawlessly but drive real business outcomes."
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
      />
      
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link key={service.href} href={service.href} className="group">
                <div className="h-full p-8 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl hover:border-[var(--brand-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--brand-primary)]/10 flex flex-col">
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--brand-primary)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  <div className="text-[var(--brand-primary)] text-sm font-medium flex items-center gap-2 mt-auto">
                    Learn more 
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Ready to transform your ideas into reality?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Let's Start Building
        </a>
      </section>
    </main>
  );
}
