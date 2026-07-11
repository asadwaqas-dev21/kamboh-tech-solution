"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function FounderSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-[#fafcff] rounded-[32px] p-8 md:p-16 border border-blue-50 shadow-sm relative overflow-hidden">

          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#0ea5e9]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-[#0ea5e9]/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">

            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                {/* Image Wrapper */}
                <div className="aspect-[4/5] rounded-[24px] overflow-hidden border border-gray-100 shadow-lg relative bg-white">
                  <img
                    src="/asad.png"
                    alt="Ch Asad Waqas Kamboh"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                {/* Small floating badge */}
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-col gap-1 hidden md:flex">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Experience</span>
                  <span className="text-2xl font-black text-[#0ea5e9]">2+ Years</span>
                </div>
              </div>
            </motion.div>

            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-3 text-[#0ea5e9] text-[13px] font-bold tracking-widest uppercase mb-6">
                <span className="w-8 h-[1px] bg-[#0ea5e9]"></span>
                // Meet the Founder
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-[1.1]">
                Ch Asad Waqas Kamboh
              </h2>
              <p className="text-[#0ea5e9] font-semibold text-lg mb-8 uppercase tracking-widest text-[13px]">
                Founder & CEO
              </p>

              <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-10">
                <p>
                  "I started Kamboh Tech Solutions with a simple belief: technology should accelerate your business, not complicate it. Over the years, I've seen too many companies struggle with bloated software and poor technical guidance."
                </p>
                <p>
                  "Our mission is to cut through the noise. We build lean, powerful, and highly scalable solutions that solve real business problems. When you partner with us, you're not just getting a vendor—you're getting a dedicated technical partner committed to your growth."
                </p>
              </div>

              <div className="flex items-center gap-4">
                <a href="#" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:bg-blue-50 transition-all">
                  <LinkedinIcon size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:bg-blue-50 transition-all">
                  <TwitterIcon size={20} />
                </a>
                <a href="mailto:kambotech@gmail.com" className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:bg-blue-50 transition-all">
                  <Mail size={20} />
                </a>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
