import { Rocket, Users, Settings, Target } from "lucide-react";

export default function OutcomesSection() {
  const outcomes = [
    {
      title: "Launch Your Product",
      description: "Transform your idea into a functional mobile or web application with a clear development roadmap, scalable architecture and production-ready deployment.",
      icon: <Rocket className="w-6 h-6 text-[var(--brand-primary)]" />
    },
    {
      title: "Improve Customer Experience",
      description: "Create responsive, accessible and user-friendly interfaces that perform consistently across mobile, tablet and desktop devices.",
      icon: <Users className="w-6 h-6 text-[var(--brand-primary)]" />
    },
    {
      title: "Automate Repetitive Work",
      description: "Connect your tools, data and workflows to reduce manual tasks, minimize errors and improve operational efficiency.",
      icon: <Settings className="w-6 h-6 text-[var(--brand-primary)]" />
    },
    {
      title: "Strengthen Your Digital Presence",
      description: "Improve website structure, performance, content and search visibility to attract more relevant visitors and enquiries.",
      icon: <Target className="w-6 h-6 text-[var(--brand-primary)]" />
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
            Technology should solve business problems—not create more of them.
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed font-light">
            Our work focuses on practical outcomes: launching products faster, simplifying operations, improving customer experiences and building digital systems that are easier to maintain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {outcomes.map((outcome) => (
            <div key={outcome.title} className="card p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[var(--brand-primary)]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {outcome.icon}
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">{outcome.title}</h3>
              <p className="text-[16px] text-[var(--text-secondary)] font-light leading-relaxed">
                {outcome.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
