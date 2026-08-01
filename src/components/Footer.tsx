import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 0h-14C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM8 19H5V8h3v11zM6.5 6.73c-.97 0-1.75-.79-1.75-1.76s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.76-1.75 1.76zM20 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V8h3v1.76c1.4-2.58 7-2.77 7 2.47V19z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.2c3.2 0 3.6 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.25.07 1.62.07 4.81 0 3.2 0 3.56-.07 4.81-.15 3.23-1.66 4.77-4.92 4.92-1.25.06-1.62.07-4.85.07-3.2 0-3.56 0-4.81-.07-3.27-.15-4.77-1.69-4.92-4.92C2.21 15.56 2.2 15.19 2.2 12c0-3.2 0-3.56.07-4.81C2.42 3.96 3.93 2.42 7.19 2.27 8.44 2.21 8.8 2.2 12 2.2zm0-2.2C8.74 0 8.33.01 7.05.07 2.7.27.27 2.7.07 7.05.01 8.33 0 8.74 0 12c0 3.26.01 3.67.07 4.95.2 4.36 2.63 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24c3.26 0 3.67-.01 4.95-.07 4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95 0-3.26-.01-3.67-.07-4.95-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
  </svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const footerLinks = {
  Services: [
    { name: "Mobile App Development", path: "/services/mobile-app-development" },
    { name: "Web App Development", path: "/services/web-application-development" },
    { name: "Backend & API", path: "/services/backend-api-development" },
    { name: "AI Automation", path: "/services/ai-automation" },
    { name: "Claude Code Development", path: "/services/claude-code-development" },
    { name: "SEO Services", path: "/services/seo" },
  ],
  Company: [
    { name: "Work", path: "/work" },
    { name: "Industries", path: "/industries" },
    { name: "Process", path: "/process" },
    { name: "About", path: "/about" },
    { name: "Insights", path: "/insights" },
  ],
};

const contact = [
  { icon: <Mail size={16} />, text: "kambotech@gmail.com", href: "mailto:kambotech@gmail.com" },
  { icon: <Phone size={16} />, text: "PAK: +92 302 8207226", href: "tel:+923028207226" },
  {
    icon: <MapPin size={16} />,
    text: "Plot 111 Block A1 PIA Housing Society Johar Town Lahore Pakistan",
  },
];

const socials = [
  {
    label: "LinkedIn",
    icon: <LinkedInIcon />,
    href: "https://www.linkedin.com/company/kamboh-tech-solutions/",
  },
  {
    label: "Instagram",
    icon: <InstagramIcon />,
    href: "https://www.instagram.com/asadwaqas3134",
  },
  {
    label: "Github",
    icon: <GithubIcon />,
    href: "https://github.com/",
  },
  {
    label: "Youtube",
    icon: <YoutubeIcon />,
    href: "https://www.youtube.com/",
  },
  {
    label: "Facebook",
    icon: <FacebookIcon />,
    href: "https://www.facebook.com/",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--bg-dark)] overflow-hidden border-t border-[var(--brand-secondary-alt)]">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-[var(--brand-primary)] opacity-10 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Brand & CTA Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="inline-block mb-8 transition-transform hover:scale-105 duration-300">
              <img
                src="/logo.png"
                alt="Kamboh Tech Solutions"
                className="h-10 md:h-14 w-auto object-contain brightness-0 invert opacity-95 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-[#8c9fba] text-[15px] leading-relaxed mb-8 max-w-sm font-light">
              We build software, automate workflows and create digital experiences that help businesses grow. A practical technology partner for growing businesses.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-alt)] text-white text-sm font-medium transition-all duration-300 group shadow-lg"
            >
              Start Your Project
              <ArrowRight size={16} className="text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </Link>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Services Column */}
          <div className="lg:col-span-2 pt-2">
            <h4 className="text-white font-semibold mb-7 text-[15px] tracking-wide">Services</h4>
            <ul className="flex flex-col gap-4.5">
              {footerLinks.Services.map((l) => (
                <li key={l.name}>
                  <Link href={l.path} className="text-[14px] text-[#8c9fba] hover:text-white transition-colors duration-200 font-light flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{l.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 pt-2">
            <h4 className="text-white font-semibold mb-7 text-[15px] tracking-wide">Company</h4>
            <ul className="flex flex-col gap-4.5">
              {footerLinks.Company.map((l) => (
                <li key={l.name}>
                  <Link href={l.path} className="text-[14px] text-[#8c9fba] hover:text-white transition-colors duration-200 font-light flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{l.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 pt-2">
            <h4 className="text-white font-semibold mb-7 text-[15px] tracking-wide">Contact</h4>
            <ul className="flex flex-col gap-5 mb-8">
              {contact.map((c) => (
                <li key={c.text}>
                  <a href={c.href} className="flex items-start gap-3.5 text-[14px] text-[#8c9fba] hover:text-white transition-colors duration-200 group font-light">
                    <span className="mt-0.5 text-[var(--brand-primary)] opacity-80 group-hover:opacity-100 transition-opacity bg-[var(--brand-primary)]/10 p-1.5 rounded-md">{c.icon}</span>
                    <span className="leading-relaxed">{c.text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 mt-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-[#8c9fba] hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:text-white hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-[13px] text-[#6b7b93] font-light">
            &copy; {year} Kamboh Tech Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy-policy" className="text-[13px] text-[#6b7b93] hover:text-white transition-colors duration-200 font-light">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-[13px] text-[#6b7b93] hover:text-white transition-colors duration-200 font-light">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
