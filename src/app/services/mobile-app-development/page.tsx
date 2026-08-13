import { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { BentoCard } from '@/components/ui/BentoCard';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Mobile App Development | Kamboh Tech Solutions',
  description: 'High-performance iOS and Android applications built with modern frameworks like Flutter to reach your audience anywhere.',
};

export default function MobileAppPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <PageHero
        eyebrow="Mobile Engineering"
        title="Apps that live in your customers' pockets."
        description="We build fast, reliable, and beautifully designed mobile applications for both iOS and Android platforms, ensuring a seamless user experience."
        primaryCta={{ label: "Discuss Your App Idea", href: "/contact" }}
      >
        <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-[#0F172A] border border-[var(--border)] shadow-2xl flex items-center justify-center">
            <Image
              src="/images/service-mobile.jpg"
              alt="Mobile App Development abstract illustration"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
        </div>
      </PageHero>

      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">Our Mobile Services</h2>
            <p className="text-lg text-[var(--text-secondary)]">From concept to App Store launch, we handle the entire lifecycle.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BentoCard title="Cross-Platform (Flutter)" description="Write once, deploy everywhere. High-performance apps for iOS and Android using a single codebase." />
            <BentoCard title="Native Development" description="When you need maximum performance and access to deep device APIs, we build pure native apps." />
            <BentoCard title="Mobile UI/UX Design" description="Intuitive, gesture-driven interfaces designed specifically for mobile contexts." />
            <BentoCard title="App Store Deployment" description="We handle the rigorous submission process for both the Apple App Store and Google Play Store." />
            <BentoCard title="API Integration" description="Seamlessly connect your mobile app to your backend services, databases, and third-party APIs." />
            <BentoCard title="Ongoing Maintenance" description="Continuous updates, bug fixes, and feature additions to keep your app running smoothly." />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8 leading-tight">
          Ready to launch your mobile app?
        </h2>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 text-lg"
        >
          Get a Mobile App Quote
        </a>
      </section>
    </main>
  );
}
