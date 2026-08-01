import Link from "next/link";
import { Smartphone, Monitor, Layout, Database, Bot, Terminal, Search, ArrowRight } from "lucide-react";

const services = [
  {
    id: "mobile",
    title: "Mobile App Development",
    intro: "Cross-platform applications built for real users and business growth.",
    desc: "We design, develop and deploy Android and iOS applications using Flutter. Our mobile development services cover interface implementation, authentication, database integration, APIs, notifications, payments, testing and Google Play Store deployment.",
    capabilities: ["Flutter app development", "Android and iOS applications", "Firebase and Supabase integration", "API and payment integration", "Admin dashboard connectivity", "Google Play Store publishing"],
    icon: <Smartphone className="w-6 h-6" />,
    path: "/services/mobile-app-development",
    cta: "Explore Mobile Development"
  },
  {
    id: "web",
    title: "Web Application Development",
    intro: "Fast, scalable and conversion-focused web experiences.",
    desc: "We develop modern websites, dashboards, portals and web applications using Next.js. Every project is built with responsive layouts, reusable components, accessible navigation and production deployment in mind.",
    capabilities: ["Business websites", "SaaS and MVP development", "Customer portals", "Admin dashboards", "Booking systems", "Next.js application development"],
    icon: <Monitor className="w-6 h-6" />,
    path: "/services/web-application-development",
    cta: "Explore Web Development"
  },
  {
    id: "frontend",
    title: "Frontend Development",
    intro: "Responsive interfaces that are clear, fast and easy to use.",
    desc: "We convert designs and business requirements into maintainable frontend experiences. Our development approach prioritizes component consistency, accessibility, performance and responsive behaviour.",
    capabilities: ["Next.js frontend development", "React component development", "Figma-to-Next.js implementation", "Responsive interface development", "Dashboard development", "Frontend debugging and optimization"],
    icon: <Layout className="w-6 h-6" />,
    path: "/services/frontend-development",
    cta: "Explore Frontend Services"
  },
  {
    id: "backend",
    title: "Backend and API Development",
    intro: "Reliable systems that connect your application, users and data.",
    desc: "We develop and integrate backend functionality for mobile and web applications using Firebase, Supabase, PostgreSQL and Django REST Framework. Our work includes authentication, databases, storage, APIs and permission-based workflows.",
    capabilities: ["Firebase backend services", "Supabase development", "PostgreSQL database integration", "Django REST API development", "Authentication and user roles", "Third-party API integration"],
    icon: <Database className="w-6 h-6" />,
    path: "/services/backend-api-development",
    cta: "Explore Backend Services"
  },
  {
    id: "automation",
    title: "AI and Business Automation",
    intro: "Turn repetitive processes into connected digital workflows.",
    desc: "We help businesses automate repetitive tasks, data movement, customer communication and internal operations. Solutions are designed around the company's existing processes rather than forcing unnecessary tools into the workflow.",
    capabilities: ["Workflow automation", "Lead-management automation", "Form and database automation", "Email and notification workflows", "AI-assisted internal tools", "Application integrations"],
    icon: <Bot className="w-6 h-6" />,
    path: "/services/ai-automation",
    cta: "Explore Automation Services"
  },
  {
    id: "claude",
    title: "Claude Code Development",
    intro: "Use Claude Code effectively across your development workflow.",
    desc: "We help developers and businesses configure Claude Code, understand existing repositories, implement features, fix bugs, refactor code and automate engineering tasks. Claude Code is an Anthropic technology used within our development service.",
    capabilities: ["Claude Code setup and configuration", "CLAUDE.md project instructions", "Existing codebase onboarding", "Feature development", "Bug fixing and refactoring", "Test and development workflow automation", "MCP and development-tool integrations", "GitHub workflow assistance"],
    icon: <Terminal className="w-6 h-6" />,
    path: "/services/claude-code-development",
    cta: "Explore Claude Code Services"
  },
  {
    id: "seo",
    title: "Search Engine Optimization",
    intro: "Build a stronger search presence with technically sound SEO.",
    desc: "We improve website structure, content relevance, technical performance and internal linking to help search engines understand your services and help potential customers find the right information.",
    capabilities: ["Technical SEO audits", "On-page optimization", "Keyword and search-intent research", "Service-page optimization", "Local SEO", "Content planning", "Core Web Vitals improvements", "Search Console monitoring"],
    icon: <Search className="w-6 h-6" />,
    path: "/services/seo",
    cta: "Explore SEO Services"
  }
];

interface ServicesSectionProps {
  limit?: number;
}

export default function ServicesSection({ limit }: ServicesSectionProps = {}) {
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
            Engineering and growth services under one roof
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed font-light">
            Choose a focused service or engage our team for an end-to-end digital product. Every engagement is planned around your business objectives, users and technical requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedServices.map((service) => (
            <div key={service.id} className="flex flex-col p-8 border border-[var(--border)] rounded-2xl bg-white hover:border-[#cbd5e1] hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-[var(--brand-primary)]/10 flex items-center justify-center text-[var(--brand-primary)] mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{service.title}</h3>
              <p className="font-medium text-[var(--text-primary)] mb-3 text-[15px]">{service.intro}</p>
              <p className="text-[15px] text-[var(--text-secondary)] font-light leading-relaxed mb-6">
                {service.desc}
              </p>
              
              <div className="mt-auto">
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Capabilities</p>
                <ul className="flex flex-col gap-2 mb-8">
                  {service.capabilities.slice(0, 4).map((cap, i) => (
                    <li key={i} className="text-[14px] text-[var(--text-secondary)] font-light flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] mt-1.5 shrink-0" />
                      {cap}
                    </li>
                  ))}
                  {service.capabilities.length > 4 && (
                    <li className="text-[14px] text-[var(--text-muted)] italic pl-3.5">+ more</li>
                  )}
                </ul>

                <Link href={service.path} className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-primary-alt)] transition-colors group">
                  {service.cta}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
