import Link from "next/link";
import { ArrowRight, BarChart } from "lucide-react";

export default function FeaturedWorkSection() {
  // Placeholder case studies based on strategy recommendations
  const caseStudies = [
    {
      id: "project-1",
      client: "ServicePro Solutions",
      industry: "Local Service Businesses",
      problem: "Manual booking processes resulting in double-bookings and lost leads.",
      solution: "Developed a Next.js web application with an automated booking and lead-management workflow.",
      technologies: ["Next.js", "Supabase", "Tailwind CSS"],
      result: "40% increase in qualified leads and zero double-bookings.",
      path: "/work/servicepro-booking-system"
    },
    {
      id: "project-2",
      client: "EduTech Mobile",
      industry: "Education",
      problem: "Students could not access course materials consistently on mobile devices.",
      solution: "Built a cross-platform Flutter application with offline capabilities and Firebase authentication.",
      technologies: ["Flutter", "Firebase", "PostgreSQL"],
      result: "10k+ active users and 35% improvement in student retention.",
      path: "/work/edutech-mobile-app"
    }
  ];

  return (
    <section className="py-24 bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
            Selected work and measurable outcomes
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed font-light">
            Explore how we turn business requirements into functional mobile applications, websites, backend systems and automation workflows.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {caseStudies.map((study) => (
            <div key={study.id} className="card p-8 md:p-10 flex flex-col lg:flex-row gap-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <span className="section-label">{study.industry}</span>
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">{study.client}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-2">The Problem</h4>
                    <p className="text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-2">Our Solution</h4>
                    <p className="text-[15px] text-[var(--text-secondary)] font-light leading-relaxed">{study.solution}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {study.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border)] rounded text-xs font-medium text-[var(--text-secondary)]">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link href={study.path} className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-primary-alt)] transition-colors group">
                  View Case Study
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="lg:w-[320px] shrink-0 bg-[var(--brand-primary)]/5 border border-[var(--brand-primary)]/20 rounded-xl p-6 flex flex-col justify-center items-start">
                <div className="w-10 h-10 rounded-lg bg-[var(--brand-primary)]/10 flex items-center justify-center mb-4">
                  <BarChart className="w-5 h-5 text-[var(--brand-primary)]" />
                </div>
                <div className="text-sm font-semibold text-[var(--brand-primary)] uppercase tracking-wider mb-2">Measurable Result</div>
                <p className="text-xl font-bold text-[var(--text-primary)] leading-tight">{study.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
