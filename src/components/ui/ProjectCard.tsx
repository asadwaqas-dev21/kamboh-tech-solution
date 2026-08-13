import Link from 'next/link';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  href: string;
  imageSrc?: string;
}

export function ProjectCard({
  title,
  category,
  summary,
  technologies,
  href,
  imageSrc
}: ProjectCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[var(--primary)] hover:shadow-xl hover:shadow-[var(--primary)]/10 h-full flex flex-col">
        {/* Project Image Placeholder / Graphic */}
        <div className="relative h-64 bg-[#0A1628] border-b border-[var(--border)] overflow-hidden flex items-center justify-center p-6">
          {imageSrc ? (
            <Image 
              src={imageSrc}
              alt={title}
              fill
              className="object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full border border-[var(--border)]/30 rounded-xl bg-[#0F172A] shadow-2xl relative overflow-hidden group-hover:-translate-y-2 group-hover:shadow-[var(--primary)]/20 transition-all duration-500">
              {/* Abstract Product Representation */}
              <div className="absolute top-0 left-0 w-full h-8 bg-[#1E293B] border-b border-[var(--border)]/20 flex items-center px-4 space-x-2">
                <div className="w-2 h-2 rounded-full bg-red-400/50"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400/50"></div>
                <div className="w-2 h-2 rounded-full bg-green-400/50"></div>
              </div>
              <div className="mt-12 mx-4 space-y-3 opacity-50">
                <div className="w-1/3 h-4 rounded bg-blue-500/20"></div>
                <div className="w-full h-24 rounded border border-[var(--border)]/20 bg-slate-800/50"></div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col flex-grow">
          <div className="text-[var(--primary)] text-sm font-semibold tracking-wide uppercase mb-3">
            {category}
          </div>
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4 group-hover:text-[var(--primary)] transition-colors">
            {title}
          </h3>
          <p className="text-[var(--text-secondary)] mb-8 flex-grow leading-relaxed">
            {summary}
          </p>

          <div className="mt-auto">
            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-full bg-[#0F172A] border border-[var(--border)]/50 text-[var(--text-muted)] text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="inline-flex items-center text-[var(--text-primary)] font-medium group-hover:text-[var(--primary)] transition-colors">
              View Project
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
