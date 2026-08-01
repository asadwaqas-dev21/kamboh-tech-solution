import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUsSection() {
  const reasons = [
    {
      title: "Complete Delivery",
      desc: "From interface development and databases to deployment and post-launch support, we manage the technical journey as one connected process."
    },
    {
      title: "Modern Technology",
      desc: "We use proven technologies such as Flutter, Next.js, Firebase, Supabase, PostgreSQL and Django based on the actual needs of each project."
    },
    {
      title: "Clear Communication",
      desc: "Project scope, progress, responsibilities and next steps remain visible throughout the engagement."
    },
    {
      title: "Business-Focused Decisions",
      desc: "Technology decisions are made around users, operational requirements and measurable business value—not trends alone."
    },
    {
      title: "Long-Term Maintainability",
      desc: "We prioritize structured code, reusable components, clear architecture and development practices that make future improvements easier."
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight tracking-tight">
            A practical technology partner for growing businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={reason.title} 
              className={`p-8 bg-white border border-[var(--border)] rounded-2xl ${
                index === reasons.length - 1 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-[var(--brand-primary)] shrink-0" />
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{reason.title}</h3>
              </div>
              <p className="text-[15px] text-[var(--text-secondary)] font-light leading-relaxed pl-9">
                {reason.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
