import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ProjectGallery } from '@/components/ProjectGallery';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Mobile & Web Development Projects | Kamboh Tech Solutions',
  description: 'Explore selected Flutter applications, Next.js projects, management systems, API integrations, and digital products.',
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Selected Work"
        title="Projects built around real users and workflows."
        description="Our work includes mobile applications, management systems, operational tools, frontend experiences, backend integrations, and deployment support."
        primaryCta={{ label: "Discuss a Similar Project", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/work-visual.jpg"
              alt="Mobile and Web Application Projects"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
        </div>
      </PageHero>

      {/* Project Gallery */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-7xl mx-auto">
          <ProjectGallery />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Have a product idea or a system that needs improvement?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Discuss Your Project
        </a>
      </section>
    </main>
  );
}
