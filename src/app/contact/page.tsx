import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Kamboh Tech Solutions | Discuss Your Project',
  description: 'Tell Kamboh Tech Solutions about your mobile app, Next.js website, integration, automation, or SEO project.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      {/* Custom Hero for Contact Page */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-6">
            Start a Conversation
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-6 leading-tight">
            Tell us what you want to build, improve, or automate.
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 leading-relaxed">
            Share the problem, current situation, and desired outcome. We will review the information and respond with practical next steps.
          </p>
          <div className="text-sm font-medium text-[var(--text-muted)] tracking-wide">
            We aim to reply within one business day.
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 xl:col-span-8">
             <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 md:p-10 shadow-xl shadow-black/5">
                <ContactForm />
             </div>
          </div>

          {/* Right Column: Contact Details & Side Panel */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-12">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-2">Email</h3>
                  <a href="mailto:projects@kambtech.site" className="text-lg font-medium text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors">
                    projects@kambtech.site
                  </a>
                </div>
                
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-2">Phone</h3>
                  <a href="tel:+923000000000" className="text-lg font-medium text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors">
                    +92 (300) 000-0000
                  </a>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Replace with actual verified number</p>
                </div>
                
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-2">Location</h3>
                  <p className="text-lg font-medium text-[var(--text-primary)]">Lahore, Pakistan</p>
                </div>
                
                <div>
                  <h3 className="text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-2">Availability</h3>
                  <p className="text-lg font-medium text-[var(--text-primary)]">Remote projects and online meetings</p>
                </div>
              </div>
            </div>

            <div className="h-px bg-[var(--border)] w-full"></div>

            {/* Side Panel */}
            <div className="bg-[#0A1628] border border-[var(--border)] rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">What happens next?</h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start text-slate-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                  We review your requirements.
                </li>
                <li className="flex items-start text-slate-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                  We identify missing information.
                </li>
                <li className="flex items-start text-slate-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                  We suggest a practical next step.
                </li>
                <li className="flex items-start text-slate-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
                  We confirm scope before development begins.
                </li>
              </ul>
              
              <div className="p-4 bg-[var(--bg-primary)] border border-[var(--border)]/50 rounded-xl">
                <p className="text-sm font-semibold text-[var(--text-primary)] text-center leading-relaxed">
                  No obligation. No automated sales pressure. No unsupported promises.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
