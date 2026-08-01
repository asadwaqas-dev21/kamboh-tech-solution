"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: "Industries", path: "/industries" },
    { name: "Process", path: "/process" },
    { name: "About", path: "/about" },
    { name: "Insights", path: "/insights" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceLinks = [
    { name: "Mobile App Development", path: "/services/mobile-app-development" },
    { name: "Web Application Development", path: "/services/web-application-development" },
    { name: "Frontend Development", path: "/services/frontend-development" },
    { name: "Backend and API Development", path: "/services/backend-api-development" },
    { name: "AI Automation", path: "/services/ai-automation" },
    { name: "Claude Code Development", path: "/services/claude-code-development" },
    { name: "SEO Services", path: "/services/seo" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-[var(--border)]" : "bg-transparent py-2"}`}>
      <nav className="relative max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img src="/logo.png" alt="Kamboh Tech Solutions Logo" className="h-10 md:h-14 w-auto object-contain transition-all duration-300" />
        </Link>

        {/* Centered links */}
        <ul className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          <li>
            <Link href="/" className={`text-[15px] font-medium transition-colors ${pathname === '/' ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
              Home
            </Link>
          </li>
          
          {/* Services Dropdown */}
          <li 
            className="relative group"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className={`flex items-center gap-1 text-[15px] font-medium transition-colors ${pathname?.startsWith('/services') ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
              Services <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 ${servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}`}>
              <div className="bg-white border border-[var(--border)] rounded-xl shadow-lg p-3 w-[280px] flex flex-col gap-1">
                <Link href="/services" className="px-4 py-2 font-semibold text-[var(--brand-primary)] hover:bg-[var(--bg-secondary)] rounded-lg text-sm transition-colors">
                  All Services Overview
                </Link>
                <div className="h-px bg-[var(--border)] my-1 mx-2"></div>
                {serviceLinks.map((link) => (
                  <Link 
                    key={link.path}
                    href={link.path}
                    className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </li>

          {navLinks.filter(link => link.name !== 'Home').map((link) => (
            <li key={link.path}>
              <Link href={link.path} className={`text-[15px] font-medium transition-colors ${pathname?.startsWith(link.path) && link.path !== '/' ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/contact" className="btn-primary">
            Start Your Project
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-colors">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[var(--border)] px-6 py-6 flex flex-col gap-2 max-h-[calc(100vh-80px)] overflow-y-auto">
          <Link href="/" onClick={() => setOpen(false)} className={`py-2 font-medium ${pathname === '/' ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)]'}`}>Home</Link>
          
          <div className="py-2">
            <div className="font-medium text-[var(--text-primary)] mb-2">Services</div>
            <div className="flex flex-col pl-4 gap-3 border-l-2 border-[var(--border)] ml-1">
              <Link href="/services" onClick={() => setOpen(false)} className="text-sm font-semibold text-[var(--brand-primary)]">All Services Overview</Link>
              {serviceLinks.map((link) => (
                <Link 
                  key={link.path}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  className={`text-sm ${pathname === link.path ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)]'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.filter(link => link.name !== 'Home').map((link) => (
            <Link 
              key={link.path} 
              href={link.path} 
              onClick={() => setOpen(false)} 
              className={`py-2 font-medium ${pathname?.startsWith(link.path) ? 'text-[var(--brand-primary)]' : 'text-[var(--text-secondary)]'}`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 justify-center w-full"
          >
            Start Your Project
          </Link>
        </div>
      )}
    </header>
  );
}
