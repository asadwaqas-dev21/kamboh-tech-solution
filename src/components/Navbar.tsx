"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(30,93,153,0.08)]" : "bg-transparent py-2"}`}>
      {/* Secondary color accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-secondary-bg" />

      <nav className="relative max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 shrink-0">
          <img src="/logo.png" alt="Kamboh Tech Solutions Logo" className="h-10 md:h-14 w-auto object-contain transition-all duration-300" />
        </a>

        {/* Centered links — absolute so they're dead center regardless of logo/CTA width */}
        <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <li><a href="/" className={`text-sm font-medium link-hover ${pathname === '/' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Home</a></li>
          <li><a href="/about" className={`text-sm font-medium link-hover ${pathname === '/about' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>About</a></li>
          <li><a href="/services" className={`text-sm font-medium link-hover ${pathname === '/services' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Services</a></li>
          <li><a href="/contact" className={`text-sm font-medium link-hover ${pathname === '/contact' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Contact</a></li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://calendly.com/sal-growwithnextify/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book a Call
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-600 link-hover">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6 flex flex-col gap-4">
          <a href="/" onClick={() => setOpen(false)} className={`font-medium link-hover ${pathname === '/' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Home</a>
          <a href="/about" onClick={() => setOpen(false)} className={`font-medium link-hover ${pathname === '/about' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>About</a>
          <a href="/services" onClick={() => setOpen(false)} className={`font-medium link-hover ${pathname === '/services' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Services</a>
          <a href="/contact" onClick={() => setOpen(false)} className={`font-medium link-hover ${pathname === '/contact' ? 'text-[var(--brand-primary)]' : 'text-gray-600'}`}>Contact</a>
          <a
            href="https://calendly.com/sal-growwithnextify/30min"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 justify-center"
          >
            Book a Call
          </a>
        </div>
      )}
    </header>
  );
}
