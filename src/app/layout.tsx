import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kambtech.site"),
  alternates: {
    canonical: "https://kambtech.site",
  },
  title: "Software & AI Automation Company | Kamboh Tech Solutions",
  description: "Kamboh Tech Solutions develops mobile apps, Next.js websites, backend systems, AI automation and SEO solutions for startups and growing businesses.",
  keywords: ["Mobile App Development", "Next.js Web Development", "AI Automation", "Backend Development", "SEO", "Flutter", "Supabase"],
  openGraph: {
    title: "Software & AI Automation Company | Kamboh Tech Solutions",
    description: "Kamboh Tech Solutions develops mobile apps, Next.js websites, backend systems, AI automation and SEO solutions for startups and growing businesses.",
    type: "website",
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
