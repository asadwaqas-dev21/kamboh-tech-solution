import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Timeline } from '@/components/ui/Timeline';
import { BentoCard } from '@/components/ui/BentoCard';

export const metadata: Metadata = {
  title: 'Our Software Development Process | Kamboh Tech Solutions',
  description: 'See how we move from discovery and scope to development, testing, deployment, and post-launch improvement.',
};

export default function ProcessPage() {
  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We discuss the business problem, intended users, current process, project goals, and technical constraints.',
      details: [
        'Business problem',
        'Intended users',
        'Current workflow',
        'Required outcome',
        'Existing systems',
        'Timeline and constraints',
      ],
      deliverable: 'Discovery summary'
    },
    {
      number: '02',
      title: 'Scope and Planning',
      description: 'We define required features, responsibilities, milestones, technology choices, and delivery priorities.',
      details: [
        'Core features',
        'User roles',
        'Page or screen map',
        'Technology stack',
        'Project stages',
        'Assumptions and exclusions'
      ],
      deliverable: 'Project scope and milestone plan'
    },
    {
      number: '03',
      title: 'Interface and Architecture',
      description: 'We build the interface and functionality in reviewable stages instead of disappearing until the final delivery.',
      details: [
        'User flows',
        'Content hierarchy',
        'Component patterns',
        'Data structure',
        'Integration requirements',
        'Responsive behaviour'
      ],
      deliverable: 'Approved implementation direction'
    },
    {
      number: '04',
      title: 'Development',
      description: 'We develop maintainable code, integrating frontend interfaces with connected data and backend services.',
      details: [
        'Build in defined milestones',
        'Use version control',
        'Review progress regularly',
        'Connect data and services',
        'Document important decisions',
        'Keep changes focused'
      ],
      deliverable: 'Reviewable working builds'
    },
    {
      number: '05',
      title: 'Testing and Refinement',
      description: 'We test application flows, responsive behaviour, integrations, and production configuration before release.',
      details: [
        'Main user journeys',
        'Forms and validation',
        'Authentication',
        'API responses',
        'Responsive layouts',
        'Loading and error states',
        'Production configuration'
      ],
      deliverable: 'Release candidate'
    },
    {
      number: '06',
      title: 'Deployment and Improvement',
      description: 'We deploy the application and support Google Play submission, environment configuration, and future improvements.',
      details: [
        'Website deployment',
        'Environment configuration',
        'Custom domains',
        'Android production build',
        'Google Play submission support',
        'Post-launch fixes',
        'Future feature planning'
      ],
      deliverable: 'Production release and next-step plan'
    }
  ];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Our Process"
        title="A clear development process from idea to release."
        description="Good software delivery requires shared expectations, visible progress, realistic priorities, and testing before launch."
        primaryCta={{ label: "Start With Discovery", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0A1628] border border-[var(--border)] shadow-2xl flex items-center justify-center p-8">
            <div className="flex flex-col space-y-4 w-full h-full justify-center">
              <div className="h-2 w-full bg-[#0F172A] rounded overflow-hidden">
                <div className="h-full bg-[var(--primary)] w-[15%]"></div>
              </div>
              <div className="h-2 w-full bg-[#0F172A] rounded overflow-hidden">
                <div className="h-full bg-[var(--primary)] w-[40%]"></div>
              </div>
              <div className="h-2 w-full bg-[#0F172A] rounded overflow-hidden">
                <div className="h-full bg-[var(--primary)] w-[65%]"></div>
              </div>
              <div className="h-2 w-full bg-[#0F172A] rounded overflow-hidden">
                <div className="h-full bg-cyan-400 w-[90%] shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
              </div>
            </div>
        </div>
      </PageHero>

      {/* The 6 Steps */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-4xl mx-auto">
          <Timeline steps={processSteps} />
        </div>
      </section>

      {/* Collaboration Principles */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Collaboration Principles</h2>
          <p className="text-lg text-[var(--text-secondary)]">We believe in transparent communication and honest scoping to ensure successful product delivery.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <BentoCard title="Clear communication" description="Direct updates without unnecessary agency jargon." />
          <BentoCard title="Written scope" description="Documented requirements before building starts." />
          <BentoCard title="Realistic milestones" description="Attainable delivery dates based on project complexity." />
          <BentoCard title="Visible progress" description="Regular access to working builds and staging environments." />
          <BentoCard title="Honest limitations" description="We tell you what won't work, not just what you want to hear." />
          <BentoCard title="No fake metrics" description="No fabricated performance claims or impossible guarantees." />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Start with the problem—not the technology.
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Book a Project Discussion
        </a>
      </section>
    </main>
  );
}
