"use client";

import { motion } from "framer-motion";
import { Code2, Monitor, Cloud, ShieldCheck, PenTool, Wrench, Layout, Database, Server } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Custom Software",
    description: "Bespoke platforms, internal tools, and automations built around how your team actually works — not off-the-shelf compromises.",
    icon: <Code2 className="w-6 h-6" />,
  },
  {
    id: "02",
    title: "Web & Mobile Apps",
    description: "Fast, responsive web apps and native-quality mobile experiences in React, Next.js and Flutter — shipped and maintained.",
    icon: <Monitor className="w-6 h-6" />,
  },
  {
    id: "03",
    title: "Cloud & DevOps",
    description: "Cloud migration, CI/CD pipelines, and infrastructure-as-code on AWS — scalable, observable, and cost-controlled.",
    icon: <Cloud className="w-6 h-6" />,
  },
  {
    id: "04",
    title: "Cybersecurity",
    description: "Security audits, penetration testing, and hardening — so your data, your customers, and your reputation stay protected.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    id: "05",
    title: "UI/UX Design",
    description: "Research-led product design and design systems that make complex software feel effortless to use — and easy to sell.",
    icon: <PenTool className="w-6 h-6" />,
  },
  {
    id: "06",
    title: "IT Consulting & Support",
    description: "Managed IT, system integration, and a real team on the other end of the line — proactive support, not just ticket-closing.",
    icon: <Wrench className="w-6 h-6" />,
  },
  {
    id: "07",
    title: "Frontend Development",
    description: "Pixel-perfect, accessible, and highly interactive user interfaces built with React, Vue, and modern CSS frameworks.",
    icon: <Layout className="w-6 h-6" />,
  },
  {
    id: "08",
    title: "Firebase Integration",
    description: "Rapid backend development, real-time databases, authentication, and cloud functions powered by Google's Firebase.",
    icon: <Database className="w-6 h-6" />,
  },
  {
    id: "09",
    title: "Supabase Architecture",
    description: "Open-source Firebase alternative leveraging the power of PostgreSQL for robust, scalable backend architectures.",
    icon: <Server className="w-6 h-6" />,
  },
];

interface ServicesSectionProps {
  limit?: number;
}

export default function ServicesSection({ limit }: ServicesSectionProps = {}) {
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <section id="services" className="relative py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[var(--brand-secondary)]"
          >
            Our Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto"
          >
            End-to-end technology solutions tailored to drive your business forward.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start"
            >
              {/* Top Label */}
              <div className="text-xs font-mono font-bold tracking-widest text-[#a8b4c5] mb-6 uppercase">
                SVC // {service.id}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-blue-50/80 flex items-center justify-center text-[var(--brand-primary)] mb-6">
                {service.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-[var(--brand-secondary)] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {limit && limit < services.length && (
          <div className="mt-16 text-center">
            <a 
              href="/services" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white border border-gray-200 text-gray-900 font-bold hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:shadow-md transition-all duration-300"
            >
              View All Services
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
