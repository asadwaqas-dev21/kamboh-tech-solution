import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flutter Mobile App Development Services | Kamboh Tech Solutions',
  description: 'Build a professional Android and iOS application with Flutter, Firebase, Supabase, API integrations and deployment support.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-[var(--text-primary)]">
        Mobile App Development
      </h1>
      <p className="text-lg text-[var(--text-secondary)]">
        Build a professional Android and iOS application with Flutter, Firebase, Supabase, API integrations and deployment support.
      </p>
      <div className="mt-8 p-6 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl">
        <p className="text-[var(--text-muted)] text-sm">
          Placeholder for actual content. Every page should contain genuinely different information, examples, problems, solutions and proof.
        </p>
      </div>
    </div>
  );
}
