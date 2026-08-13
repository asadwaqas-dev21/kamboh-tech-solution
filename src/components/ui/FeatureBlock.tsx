import Link from 'next/link';

interface FeatureBlockProps {
  eyebrow?: string;
  title: string;
  description: string;
  reversed?: boolean;
  cta?: { label: string; href: string };
  children?: React.ReactNode;
}

export function FeatureBlock({
  eyebrow,
  title,
  description,
  reversed = false,
  cta,
  children
}: FeatureBlockProps) {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 ${reversed ? 'lg:flex-row-reverse' : ''}`}>
      {/* Text Content */}
      <div className={`max-w-xl ${reversed ? 'lg:order-2' : ''}`}>
        {eyebrow && (
          <div className="text-[var(--primary)] font-semibold text-sm tracking-wide uppercase mb-3">
            {eyebrow}
          </div>
        )}
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-5">
          {title}
        </h2>
        <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
          {description}
        </p>
        
        {cta && (
          <Link
            href={cta.href}
            className="inline-flex items-center text-[var(--primary)] font-medium hover:text-blue-700 transition-colors"
          >
            {cta.label}
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        )}
      </div>

      {/* Graphic / Visuals */}
      <div className={`relative ${reversed ? 'lg:order-1' : ''}`}>
        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
