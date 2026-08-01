import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export default function FinalCTASection() {
  return (
    <section className="py-24 bg-[var(--bg-secondary)] border-t border-[var(--border)] overflow-hidden relative">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-[var(--brand-primary)] opacity-[0.03] blur-[100px] pointer-events-none rounded-full" />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight mb-8 tracking-tight">
          Have a product idea or a system that needs improvement?
        </h2>
        
        <p className="text-lg md:text-xl text-[var(--text-secondary)] font-light leading-relaxed mb-12 max-w-2xl mx-auto">
          Tell us what you are building, what is currently slowing you down and what result you want to achieve. We will help you identify the most practical path forward.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/contact"
            className="w-full sm:w-auto btn-primary shadow-lg hover:shadow-xl group"
          >
            Start Your Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="mailto:kambotech@gmail.com"
            className="w-full sm:w-auto btn-ghost"
          >
            <Mail size={18} className="mr-2" />
            Send Us a Message
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-semibold text-[var(--text-muted)] tracking-widest uppercase">
          <span>Mobile Apps</span>
          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] opacity-50" />
          <span>Web Applications</span>
          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] opacity-50" />
          <span>Backend Systems</span>
          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] opacity-50" />
          <span>Automation</span>
          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)] opacity-50" />
          <span>SEO</span>
        </div>
      </div>
    </section>
  );
}
