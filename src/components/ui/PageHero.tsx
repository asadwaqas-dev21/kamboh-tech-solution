import Link from 'next/link';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  trustLine?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  trustLine,
  children
}: PageHeroProps) {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="max-w-2xl">
            {eyebrow && (
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-sm font-medium mb-6">
                {eyebrow}
              </div>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 leading-relaxed max-w-xl">
              {description}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
                >
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] font-medium hover:bg-[var(--bg-card)] transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>

            {trustLine && (
              <div className="text-sm font-medium text-[var(--text-muted)] tracking-wide">
                {trustLine}
              </div>
            )}
          </div>

          {/* Graphic Content */}
          {children && (
            <div className="relative">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
