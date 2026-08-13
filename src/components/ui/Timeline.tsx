interface TimelineStep {
  number: string;
  title: string;
  description: string;
  deliverable?: string;
  details?: string[];
}

interface TimelineProps {
  steps: TimelineStep[];
}

export function Timeline({ steps }: TimelineProps) {
  return (
    <div className="relative border-l border-[var(--border)] ml-6 md:ml-8 space-y-16">
      {steps.map((step, index) => (
        <div key={index} className="relative pl-8 md:pl-16">
          {/* Timeline Dot */}
          <div className="absolute -left-6 md:-left-8 top-0 flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--bg-secondary)] border-2 border-[var(--primary)] text-[var(--primary)] font-bold text-lg md:text-xl shadow-lg shadow-blue-900/20">
            {step.number}
          </div>
          
          {/* Content */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              {step.title}
            </h3>
            <p className="text-lg text-[var(--text-secondary)] mb-6">
              {step.description}
            </p>

            {step.details && step.details.length > 0 && (
              <ul className="mb-6 space-y-3">
                {step.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start text-[var(--text-muted)]">
                    <svg className="w-5 h-5 text-[var(--primary)] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            )}

            {step.deliverable && (
              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <div className="text-sm text-[var(--text-muted)] uppercase tracking-wide font-semibold mb-2">
                  Deliverable
                </div>
                <div className="text-[var(--text-primary)] font-medium">
                  {step.deliverable}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
