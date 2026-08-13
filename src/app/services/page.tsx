import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Kamboh Tech Solutions',
  description: 'Engineering and growth services under one roof.',
  robots: { index: false, follow: false }
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-[var(--text-primary)]">
        Our Services
      </h1>
      <p className="text-lg text-[var(--text-secondary)]">
        Engineering and growth services under one roof.
      </p>
      <div className="mt-8 p-6 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl">
        <p className="text-[var(--text-muted)] text-sm">
          Placeholder for actual content.
        </p>
      </div>
    </div>
  );
}
