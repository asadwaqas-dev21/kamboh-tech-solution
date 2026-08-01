import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProcessSection() {
  const processSteps = [
    {
      num: "01",
      title: "Discovery",
      desc: "We discuss your business goals, users, current systems, required features, timeline and technical constraints."
    },
    {
      num: "02",
      title: "Planning",
      desc: "We define the project scope, information architecture, feature priorities, technology stack and delivery stages."
    },
    {
      num: "03",
      title: "Design and Development",
      desc: "We build the interface and functionality in structured milestones, allowing progress to be reviewed throughout development."
    },
    {
      num: "04",
      title: "Testing",
      desc: "We test responsive behaviour, application flows, integrations, forms, APIs and production configurations."
    },
    {
      num: "05",
      title: "Deployment",
      desc: "We prepare the project for production, configure hosting and domains and support app-store or website deployment."
    },
    {
      num: "06",
      title: "Improvement",
      desc: "After launch, we monitor issues, resolve bugs and plan future improvements based on actual usage and business priorities."
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
            A clear process from idea to launch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-16">
          {processSteps.map((step) => (
            <div key={step.num} className="relative flex flex-col">
              <div className="text-5xl font-black text-[var(--bg-secondary)] mb-4 -ml-2 drop-shadow-sm">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{step.title}</h3>
              <p className="text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 btn-primary group"
          >
            Tell Us About Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
