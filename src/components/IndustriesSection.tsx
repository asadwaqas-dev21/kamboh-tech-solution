import Link from "next/link";
import { ArrowRight, Wrench, UtensilsCrossed, ShoppingBag, GraduationCap, Lightbulb } from "lucide-react";

export default function IndustriesSection() {
  const industries = [
    {
      title: "Local Service Businesses",
      desc: "Booking websites, mobile applications, lead-management workflows, local SEO and automation for cleaning companies, movers, plumbers and other service providers.",
      icon: <Wrench className="w-5 h-5 text-[var(--brand-primary)]" />,
      path: "/industries/local-service-businesses"
    },
    {
      title: "Restaurants and Food Businesses",
      desc: "Ordering applications, menus, booking systems, customer notifications, admin dashboards and delivery workflows.",
      icon: <UtensilsCrossed className="w-5 h-5 text-[var(--brand-primary)]" />,
      path: "/industries/restaurants"
    },
    {
      title: "E-commerce",
      desc: "Product catalogues, customer applications, payment integrations, order management and operational dashboards.",
      icon: <ShoppingBag className="w-5 h-5 text-[var(--brand-primary)]" />,
      path: "/industries/ecommerce"
    },
    {
      title: "Education",
      desc: "Learning applications, courses, video content, quizzes, student dashboards, notifications and role-based access.",
      icon: <GraduationCap className="w-5 h-5 text-[var(--brand-primary)]" />,
      path: "/industries/education"
    },
    {
      title: "Startups",
      desc: "MVP planning, frontend development, mobile applications, backend integration and production deployment.",
      icon: <Lightbulb className="w-5 h-5 text-[var(--brand-primary)]" />,
      path: "/industries/startups"
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight tracking-tight">
            Solutions designed around how your industry works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <Link 
              key={ind.title} 
              href={ind.path}
              className="card p-8 group flex flex-col items-start"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--brand-primary)]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                {ind.icon}
              </div>
              <h3 className="text-[17px] font-bold text-[var(--text-primary)] mb-3">{ind.title}</h3>
              <p className="text-[14px] text-[var(--text-secondary)] font-light leading-relaxed mb-6 flex-1">
                {ind.desc}
              </p>
              <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--brand-primary)] group-hover:text-[var(--brand-primary-alt)] transition-colors mt-auto">
                View Solutions
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
