import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Kamboh Tech Solutions",
  description: "Have a project in mind? Let's make it real. Reach out to Kamboh Tech Solutions.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#fafcff] pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            
            {/* Left Column */}
            <div className="lg:col-span-5 pt-4">
              <div className="flex items-center gap-3 text-[#0ea5e9] text-[13px] font-bold tracking-widest uppercase mb-8">
                <span className="w-8 h-[1px] bg-[#0ea5e9]"></span>
                // Let&apos;s Build
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-gray-900 leading-[1.1] mb-8 tracking-tight">
                Have a project in<br className="hidden md:block"/> mind? <span className="text-[#0ea5e9]">Let&apos;s make it<br className="hidden md:block"/> real.</span>
              </h1>
              
              <p className="text-[17px] text-gray-600 leading-relaxed mb-16 max-w-md">
                Tell us what you&apos;re building or what&apos;s slowing you down. We&apos;ll come back within one business day with a clear, no-pressure plan.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-[14px] border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#0ea5e9] group-hover:text-[#0ea5e9] transition-colors shrink-0 shadow-sm">
                    <Mail strokeWidth={1.5} size={22} />
                  </div>
                  <div className="pt-2">
                    <p className="text-[11px] uppercase tracking-widest font-bold text-gray-400 mb-1">Email</p>
                    <a href="mailto:hello@kambohtech.com" className="text-gray-900 font-medium text-[15px] hover:text-[#0ea5e9] transition-colors">
                      hello@kambohtech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-[14px] border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#0ea5e9] group-hover:text-[#0ea5e9] transition-colors shrink-0 shadow-sm">
                    <Phone strokeWidth={1.5} size={22} />
                  </div>
                  <div className="pt-2">
                    <p className="text-[11px] uppercase tracking-widest font-bold text-gray-400 mb-1">Phone</p>
                    <a href="tel:+920000000000" className="text-gray-900 font-medium text-[15px] hover:text-[#0ea5e9] transition-colors">
                      +92 302 8207226
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-[14px] border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#0ea5e9] group-hover:text-[#0ea5e9] transition-colors shrink-0 shadow-sm">
                    <MapPin strokeWidth={1.5} size={22} />
                  </div>
                  <div className="pt-2">
                    <p className="text-[11px] uppercase tracking-widest font-bold text-gray-400 mb-1">Office</p>
                    <p className="text-gray-900 font-medium text-[15px]">
                      Lahore, Pakistan
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7 bg-white rounded-[24px] shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-gray-100 p-8 md:p-10 relative">
              <ContactForm />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
