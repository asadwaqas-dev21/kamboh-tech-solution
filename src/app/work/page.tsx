import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { ProjectGallery } from '@/components/ProjectGallery';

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
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center p-4">
          <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full h-full opacity-70">
            {/* App Mockups */}
            <div className="bg-[#1E293B] border border-[var(--border)]/30 rounded-xl overflow-hidden shadow-inner flex flex-col">
               <div className="h-4 bg-[var(--bg-secondary)] border-b border-[var(--border)]/20"></div>
               <div className="flex-grow bg-slate-800/50 m-2 rounded"></div>
            </div>
            <div className="bg-[var(--primary)]/10 border border-[var(--primary)]/30 rounded-xl overflow-hidden shadow-inner flex flex-col">
               <div className="h-4 bg-[var(--primary)]/20 border-b border-[var(--border)]/20"></div>
               <div className="flex-grow bg-[var(--primary)]/5 m-2 rounded"></div>
            </div>
            <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-xl overflow-hidden shadow-inner flex flex-col col-span-2">
               <div className="h-4 bg-cyan-900/40 border-b border-cyan-500/20"></div>
               <div className="flex-grow flex space-x-2 m-2">
                  <div className="w-1/4 h-full bg-cyan-900/30 rounded"></div>
                  <div className="w-3/4 h-full bg-cyan-900/30 rounded"></div>
               </div>
            </div>
          </div>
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
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Discuss Your Project
        </a>
      </section>
    </main>
  );
}
