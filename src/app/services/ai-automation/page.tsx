import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'AI & Business Automation | Kamboh Tech Solutions',
  description: 'Streamline operations and reduce manual workloads with intelligent, integrated AI automation solutions.',
};

export default function AIAutomationPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="AI Automation"
        title="Intelligent systems that work for you."
        description="We integrate advanced AI models into your workflows to automate repetitive tasks, enhance decision-making, and scale your operations without increasing overhead."
        primaryCta={{ label: "Discuss Your Project", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-ai.jpg"
              alt="AI Automation abstract illustration"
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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">What We Deliver</h2>
            <p className="text-lg text-[var(--text-secondary)]">Custom AI solutions designed to solve your specific operational challenges.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="Workflow Automation" description="Connect your existing tools (Zapier, Make, custom scripts) to eliminate manual data entry and routine tasks." />
            <BentoCard title="Intelligent Chatbots" description="Deploy AI agents that handle customer support, lead qualification, and internal queries 24/7." />
            <BentoCard title="Data Extraction" description="Automatically pull, categorize, and process information from documents, emails, and unstructured data." />
            <BentoCard title="Predictive Analytics" description="Use historical data to forecast trends, customer behavior, and inventory needs." />
            <BentoCard title="Custom LLM Integration" description="Integrate OpenAI, Claude, or open-source models directly into your proprietary software." />
            <BentoCard title="Process Auditing" description="We analyze your current operations to identify the highest ROI automation opportunities." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Ready to automate your business?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Book a Free Consultation
        </a>
      </section>
    </main>
  );
}
