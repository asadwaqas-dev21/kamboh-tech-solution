import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  //changes done 
  title: 'Claude Code Development | Kamboh Tech Solutions',
  description: 'Accelerate your software development lifecycle using cutting-edge AI coding assistants like Claude.',
};

export default function ClaudeCodePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="AI-Assisted Development"
        title="Building software faster with Claude."
        description="We leverage Anthropic's advanced Claude models to accelerate coding, debugging, and architecture design, delivering high-quality software in record time."
        primaryCta={{ label: "Explore the Possibilities", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
          <Image
            src="/images/service-claude.jpg"
            alt="Claude Code Development abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">How We Use AI</h2>
            <p className="text-lg text-[var(--text-secondary)]">AI doesn't replace engineers; it makes them 10x more effective.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="Rapid Prototyping" description="Turn ideas into functional proofs of concept in days, not weeks, using AI-generated boilerplate." />
            <BentoCard title="Code Refactoring" description="Instantly modernize legacy codebases, improve readability, and optimize performance." />
            <BentoCard title="Intelligent Debugging" description="We use Claude to trace complex bugs and identify edge cases faster than traditional methods." />
            <BentoCard title="Automated Testing" description="Generate comprehensive unit and integration test suites to ensure robust, error-free deployments." />
            <BentoCard title="Architecture Planning" description="Validate system designs and database schemas against industry best practices using AI insight." />
            <BentoCard title="Cost Efficiency" description="By accelerating the development cycle, we reduce the total cost of engineering for your project." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Want to build your next product 2x faster?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Hire Our Engineering Team
        </a>
      </section>
    </main>
  );
}
