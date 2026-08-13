import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Thank You | Kamboh Tech Solutions',
  robots: { index: false, follow: false }
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center pt-20">
      <div className="max-w-2xl mx-auto px-6 text-center py-24">
        
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/20">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6 leading-tight">
          Thank you—your project details have been received.
        </h1>
        
        <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-12 leading-relaxed">
          We will review your message and reply using the contact information you provided within 1 business day.
        </p>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-8 mb-12 text-left">
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-6">While you wait:</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/services" className="block p-4 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--bg-primary)] transition-colors group">
              <span className="block font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] mb-1">Explore Services</span>
              <span className="block text-sm text-[var(--text-muted)]">View our capabilities</span>
            </Link>
            <Link href="/work" className="block p-4 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--bg-primary)] transition-colors group">
              <span className="block font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] mb-1">View Work</span>
              <span className="block text-sm text-[var(--text-muted)]">See related projects</span>
            </Link>
            <Link href="/process" className="block p-4 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--bg-primary)] transition-colors group">
              <span className="block font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] mb-1">Our Process</span>
              <span className="block text-sm text-[var(--text-muted)]">Learn how we build</span>
            </Link>
          </div>
        </div>
        
        <Link
          href="/"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Return to Homepage
        </Link>
      </div>
    </main>
  );
}
