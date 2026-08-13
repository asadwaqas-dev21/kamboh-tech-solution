import Link from 'next/link';

interface BentoCardProps {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
  size?: 'small' | 'large';
  children?: React.ReactNode;
}

export function BentoCard({
  title,
  description,
  href,
  linkText = 'Explore',
  size = 'small',
  children
}: BentoCardProps) {
  const isLarge = size === 'large';
  
  const innerContent = (
    <div className={`
      relative overflow-hidden h-full
      bg-[var(--bg-secondary)] border border-[var(--border)]
      rounded-2xl p-6 md:p-8
      transition-all duration-200
      ${href ? 'hover:border-[var(--primary)] hover:shadow-lg hover:shadow-[var(--primary)]/5' : ''}
      ${isLarge ? 'md:col-span-2' : ''}
    `}>
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-xl md:text-2xl font-semibold text-[var(--text-primary)] mb-3">
          {title}
        </h3>
        <p className="text-[var(--text-secondary)] mb-6 flex-grow">
          {description}
        </p>
        
        {href && (
          <div className="inline-flex items-center text-[var(--primary)] font-medium mt-auto group-hover:translate-x-1 transition-transform">
            {linkText}
            <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Optional Graphic / Graphic Background */}
      {children && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity flex items-end justify-end p-6">
          {children}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block group h-full">
        {innerContent}
      </Link>
    );
  }

  return (
    <div className="block h-full group">
      {innerContent}
    </div>
  );
}
