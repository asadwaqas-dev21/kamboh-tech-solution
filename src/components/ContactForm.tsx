"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState("");
  const [stage, setStage] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [requirements, setRequirements] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "loading" | "success" | "error", message?: string }>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    setStatus({ kind: "loading" });

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, website, service, stage, budget, timeline, requirements }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        window.location.href = '/thank-you';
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

  const inputClass = "w-full px-4 py-3.5 rounded-xl border border-[var(--border)] bg-white text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20 transition-all text-[15px]";
  const labelClass = "block text-[11px] uppercase tracking-widest font-bold text-[var(--text-secondary)] mb-2.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>Full Name *</label>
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
          <label htmlFor="email" className={labelClass}>Work Email *</label>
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

      <div className="grid sm:grid-cols-2 gap-6">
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
        <div>
          <label htmlFor="website" className={labelClass}>Website or App URL (Optional)</label>
          <input
            id="website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://"
            className={inputClass}
            disabled={status.kind === "loading"}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="service" className={labelClass}>Service Needed *</label>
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
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="Web Application Development">Web Application Development</option>
              <option value="Frontend Development">Frontend Development</option>
              <option value="Backend and API Integration">Backend and API Integration</option>
              <option value="AI Automation">AI Automation</option>
              <option value="Claude Code-Assisted Development">Claude Code-Assisted Development</option>
              <option value="SEO">SEO</option>
              <option value="Not Sure">Not Sure</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="stage" className={labelClass}>Project Stage *</label>
          <div className="relative">
            <select
              id="stage"
              required
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className={`${inputClass} appearance-none cursor-pointer`}
              disabled={status.kind === "loading"}
            >
              <option value="" disabled hidden>Select project stage</option>
              <option value="Idea">Idea</option>
              <option value="Planning">Planning</option>
              <option value="Design Ready">Design Ready</option>
              <option value="Existing Product">Existing Product</option>
              <option value="Needs Debugging">Needs Debugging</option>
              <option value="Ready for Deployment">Ready for Deployment</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="budget" className={labelClass}>Estimated Budget (Optional)</label>
          <div className="relative">
            <select
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={`${inputClass} appearance-none cursor-pointer`}
              disabled={status.kind === "loading"}
            >
              <option value="" disabled hidden>Select a range</option>
              <option value="< $5,000">&lt; $5,000</option>
              <option value="$5,000 - $10,000">$5,000 - $10,000</option>
              <option value="$10,000 - $20,000">$10,000 - $20,000</option>
              <option value="$20,000+">$20,000+</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="timeline" className={labelClass}>Preferred Timeline (Optional)</label>
          <div className="relative">
            <select
              id="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={`${inputClass} appearance-none cursor-pointer`}
              disabled={status.kind === "loading"}
            >
              <option value="" disabled hidden>Select a timeline</option>
              <option value="As soon as possible">As soon as possible</option>
              <option value="Within 1 month">Within 1 month</option>
              <option value="1-3 months">1-3 months</option>
              <option value="3+ months">3+ months</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className={labelClass}>Project Details *</label>
        <textarea
          id="requirements"
          required
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us what you are building, what is currently slowing you down, and what outcome you want."
          rows={5}
          className={inputClass + " resize-none leading-relaxed"}
          disabled={status.kind === "loading"}
        />
      </div>

      <div className="flex items-start mb-6">
        <div className="flex items-center h-5">
          <input
            id="consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="w-4 h-4 rounded border-[var(--border)] bg-white text-[var(--brand-primary)] focus:ring-[var(--brand-primary)] focus:ring-offset-0"
          />
        </div>
        <label htmlFor="consent" className="ml-2 text-sm text-[var(--text-secondary)]">
          I consent to Kamboh Tech Solutions processing my information to respond to this inquiry.
        </label>
      </div>

      {status.kind === "success" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-green-900/20 border border-green-500/30">
          <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-green-400">Message sent successfully!</p>
            <p className="text-sm text-green-500/80 mt-1">Thanks for reaching out. We&apos;ll get back to you within 1 business day.</p>
          </div>
        </div>
      )}

      {status.kind === "error" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-900/20 border border-red-500/30">
          <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-400">Could not send</p>
            <p className="text-sm text-red-500/80 mt-1">{status.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === "loading" || !consent}
        className="w-full py-4 rounded-xl bg-[var(--brand-primary)] hover:bg-blue-700 text-white font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-lg shadow-blue-500/20 text-[15px]"
      >
        {status.kind === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Project Details
            <Send size={16} className="-mr-1 mt-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
