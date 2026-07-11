"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [requirements, setRequirements] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "loading" | "success" | "error", message?: string }>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "loading" });

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, service, budget, requirements }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        setName("");
        setEmail("");
        setCompany("");
        setService("");
        setBudget("");
        setRequirements("");
      } else {
        setStatus({
          kind: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  }

  const inputClass = "w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#0ea5e9] focus:ring-2 focus:ring-[#0ea5e9]/15 transition-all text-[15px]";
  const labelClass = "block text-[11px] uppercase tracking-widest font-bold text-gray-500 mb-2.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name</label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            className={inputClass}
            disabled={status.kind === "loading"}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Work Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
            disabled={status.kind === "loading"}
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>Company (Optional)</label>
        <input
          id="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company name"
          className={inputClass}
          disabled={status.kind === "loading"}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="service" className={labelClass}>Service Needed</label>
          <div className="relative">
            <select
              id="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={`${inputClass} appearance-none cursor-pointer`}
              disabled={status.kind === "loading"}
            >
              <option value="" disabled hidden>Select a service</option>
              <option value="Website Development">Website Development</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="SEO">SEO</option>
              <option value="Backend Development">Backend Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Frontend Development">Frontend Development</option>
              <option value="Firebase">Firebase</option>
              <option value="Supabase">Supabase</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
        <div>
          <label htmlFor="budget" className={labelClass}>Budget Range</label>
          <div className="relative">
            <select
              id="budget"
              required
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={`${inputClass} appearance-none cursor-pointer`}
              disabled={status.kind === "loading"}
            >
              <option value="" disabled hidden>Select a range</option>
              <option value="< $1,000">&lt; $1,000</option>
              <option value="$1,000 - $5,000">$1,000 - $5,000</option>
              <option value="$5,000 - $10,000">$5,000 - $10,000</option>
              <option value="$10,000+">$10,000+</option>
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className={labelClass}>Tell us about your project</label>
        <textarea
          id="requirements"
          required
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="What are you building, and what's the goal?"
          rows={4}
          className={inputClass + " resize-none leading-relaxed"}
          disabled={status.kind === "loading"}
        />
      </div>

      {status.kind === "success" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
          <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-green-800">Message sent successfully!</p>
            <p className="text-sm text-green-700 mt-1">Thanks for reaching out. We&apos;ll get back to you within 24 hours.</p>
          </div>
        </div>
      )}

      {status.kind === "error" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
          <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Could not send</p>
            <p className="text-sm text-red-700 mt-1">{status.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === "loading"}
        className="w-full py-4 rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 shadow-[0_4px_14px_0_rgba(14,165,233,0.39)] text-[15px]"
      >
        {status.kind === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send size={16} className="-mr-1 mt-0.5" />
          </>
        )}
      </button>
      
      <p className="text-center text-[11px] font-bold text-gray-400 mt-6 uppercase tracking-widest font-mono">
        No obligation. We reply within 1 business day.
      </p>
    </form>
  );
}
