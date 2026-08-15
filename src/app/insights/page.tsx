import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Insights & Engineering Blog | Kamboh Tech Solutions',
  description: 'Technical insights on Next.js, Flutter, AI Automation, and modern software engineering.',
};

export default function InsightsPage() {
  const articles = [
    {
      title: 'Architecting Scalable Next.js Applications in 2026',
      category: 'Engineering',
      readTime: '6 min read',
      description: 'A deep dive into how we structure our App Router projects for maximum performance, caching strategies, and maintainability.',
      date: 'August 14, 2026',
    },
    {
      title: 'How AI-Assisted Coding (Claude) Reduced Our Dev Cycles by 40%',
      category: 'AI & Automation',
      readTime: '8 min read',
      description: 'Real-world case studies on integrating Anthropic models into our daily development workflow and CI/CD pipelines.',
      date: 'August 02, 2026',
    },
    {
      title: 'Flutter vs React Native: Making the Right Choice for Your Startup',
      category: 'Mobile Development',
      readTime: '5 min read',
      description: 'An objective comparison of performance, ecosystem, and developer experience between the top two cross-platform frameworks.',
      date: 'July 18, 2026',
    },
    {
      title: 'The Blueprint for High-Converting SaaS Landing Pages',
      category: 'Design & UX',
      readTime: '4 min read',
      description: 'Analyzing the UI/UX patterns that drive user acquisition in B2B software products.',
      date: 'July 05, 2026',
    },
    {
      title: 'Demystifying Technical SEO for Modern Web Apps',
      category: 'Digital Growth',
      readTime: '7 min read',
      description: 'How to ensure your React or Next.js applications are perfectly optimized for Google search crawlers.',
      date: 'June 22, 2026',
    },
    {
      title: 'Building Secure REST APIs: Beyond Just JWTs',
      category: 'Backend Architecture',
      readTime: '9 min read',
      description: 'Advanced authentication patterns, rate limiting, and defensive programming for robust backend services.',
      date: 'June 10, 2026',
    }
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Engineering Blog"
        title="Thoughts on code, design, and AI."
        description="We share our technical learnings, architectural decisions, and insights on the rapidly evolving landscape of software engineering and digital growth."
        primaryCta={{ label: "Subscribe to Newsletter", href: "#" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/insights-visual.jpg"
              alt="Insights and Engineering Blog abstract illustration"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
        </div>
      </PageHero>

      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link href="#" key={article.title} className="group flex flex-col h-full bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden hover:border-[var(--brand-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--brand-primary)]/10">
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-xs font-semibold rounded-full uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-[var(--text-muted)] text-xs font-medium">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--brand-primary)] transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 flex-grow">
                    {article.description}
                  </p>
                  <div className="mt-auto pt-6 border-t border-[var(--border)] flex items-center justify-between">
                    <span className="text-[var(--text-muted)] text-sm">{article.date}</span>
                    <span className="text-[var(--brand-primary)] font-medium text-sm group-hover:translate-x-1 transition-transform">Read Article →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
          Have a technical challenge?
        </h2>
        <p className="text-lg text-[var(--text-secondary)] mb-10">
          Our engineering team is ready to help you build your next big idea with the same rigor and expertise we write about.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Consult with our Engineers
        </Link>
      </section>
    </main>
  );
}
