export default function TrustSection() {
  const technologies = [
    "Flutter",
    "Next.js",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "Django",
    "Vercel",
    "Google Play",
  ];

  return (
    <section className="py-24 bg-white border-y border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <div className="flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
              Built with modern technologies. Delivered with a practical process.
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed font-light">
              We combine product thinking, software development and digital growth services to help businesses move from idea to launch—and from launch to measurable improvement.
            </p>
          </div>

          <div className="flex flex-col gap-6 p-8 bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border)] shadow-sm">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider">Technologies We Work With</h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <div 
                  key={tech} 
                  className="px-4 py-2 bg-white border border-[var(--border)] rounded-lg text-[15px] font-medium text-[var(--text-secondary)] shadow-sm"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
