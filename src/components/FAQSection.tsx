"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How long does it take to build a custom website or software?",
    a: "Timelines depend on the complexity and scope of the project. A standard corporate website can take 3 to 6 weeks, while complex custom software or scalable web applications may take 3 to 6 months. We provide clear roadmaps and milestones during our discovery phase.",
  },
  {
    q: "What is your UI/UX design process?",
    a: "We start with deep research into your users and business goals. From there, we create wireframes to map out the user journey, followed by high-fidelity prototypes. We focus on making the software intuitive, accessible, and aligned with your brand before any code is written.",
  },
  {
    q: "Do you provide ongoing support and maintenance?",
    a: "Yes! Launching is just the beginning. We offer ongoing maintenance, managed IT support, and continuous feature development to ensure your software remains secure, fast, and scalable as your business grows.",
  },
  {
    q: "Can you integrate with our existing tools and systems?",
    a: "Absolutely. We specialize in building custom APIs and integrating third-party tools like CRMs, ERPs, payment gateways, and marketing automation platforms to streamline your operations and eliminate data silos.",
  }
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 border ${open ? 'border-[var(--brand-primary)] shadow-md shadow-[rgba(29,156,57,0.1)]' : 'border-gray-200 shadow-sm'}`}
    >
      <button
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-gray-50/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-gray-900 text-base">{q}</span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${open ? 'bg-[var(--brand-primary)] text-white' : 'bg-gray-100 text-gray-500'}`}
        >
          {open ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="relative py-16 px-6 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-center text-[var(--text-primary)] tracking-tight mb-12"
        >
          Frequntly Asked Questions
        </motion.h2>

        <div className="flex flex-col gap-4">
          {faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
