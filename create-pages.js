const fs = require('fs');
const path = require('path');

const srcAppDir = path.join(__dirname, 'src', 'app');

const pagesToCreate = [
  {
    path: 'services/mobile-app-development',
    title: 'Flutter Mobile App Development Services | Kamboh Tech Solutions',
    desc: 'Build a professional Android and iOS application with Flutter, Firebase, Supabase, API integrations and deployment support.',
    h1: 'Mobile App Development'
  },
  {
    path: 'services/web-application-development',
    title: 'Next.js Web Development Company | Kamboh Tech Solutions',
    desc: 'Professional Next.js web development for business websites, portals, dashboards, booking systems and scalable web applications.',
    h1: 'Web Application Development'
  },
  {
    path: 'services/frontend-development',
    title: 'Frontend Development Services | Next.js & React',
    desc: 'Responsive frontend development using Next.js and React, including reusable components, dashboard interfaces and design implementation.',
    h1: 'Frontend Development'
  },
  {
    path: 'services/backend-api-development',
    title: 'Backend & API Development Services | Kamboh Tech Solutions',
    desc: 'Backend and API development using Firebase, Supabase, PostgreSQL and Django REST Framework for mobile and web applications.',
    h1: 'Backend and API Development'
  },
  {
    path: 'services/ai-automation',
    title: 'AI Workflow Automation Services | Kamboh Tech Solutions',
    desc: 'Automate repetitive business processes, customer communication, lead handling and internal workflows with connected AI-powered solutions.',
    h1: 'AI and Business Automation'
  },
  {
    path: 'services/claude-code-development',
    title: 'Claude Code Development & Automation Services',
    desc: 'Claude Code setup, codebase onboarding, feature development, bug fixing, refactoring, testing and development workflow automation.',
    h1: 'Claude Code Development'
  },
  {
    path: 'services/seo',
    title: 'SEO Services for Growing Businesses | Kamboh Tech Solutions',
    desc: 'Improve technical performance, website structure, content relevance and organic search visibility with practical SEO services.',
    h1: 'Search Engine Optimization'
  },
  {
    path: 'industries/local-service-businesses',
    title: 'Tech Solutions for Local Service Businesses | Kamboh Tech Solutions',
    desc: 'Booking websites, mobile applications, and lead-management workflows for cleaning companies, movers, plumbers and service providers.',
    h1: 'Local Service Businesses'
  },
  {
    path: 'industries/ecommerce',
    title: 'E-commerce Development Solutions | Kamboh Tech Solutions',
    desc: 'Product catalogues, customer applications, payment integrations, and order management dashboards.',
    h1: 'E-commerce'
  },
  {
    path: 'industries/education',
    title: 'EdTech & Education App Development | Kamboh Tech Solutions',
    desc: 'Learning applications, courses, student dashboards, and role-based access systems.',
    h1: 'Education'
  },
  {
    path: 'industries/restaurants',
    title: 'Restaurant Tech & Ordering Systems | Kamboh Tech Solutions',
    desc: 'Ordering applications, menus, booking systems, customer notifications, and delivery workflows.',
    h1: 'Restaurants and Food Businesses'
  },
  {
    path: 'industries/startups',
    title: 'Startup MVP & App Development | Kamboh Tech Solutions',
    desc: 'MVP planning, frontend development, mobile applications, and backend integration for startups.',
    h1: 'Startups'
  },
  {
    path: 'work',
    title: 'Our Work | Kamboh Tech Solutions',
    desc: 'Explore our portfolio of mobile applications, websites, backend systems and automation workflows.',
    h1: 'Our Work'
  },
  {
    path: 'process',
    title: 'Our Development Process | Kamboh Tech Solutions',
    desc: 'A clear engineering process from discovery and planning to design, development, testing, and deployment.',
    h1: 'A clear process from idea to launch'
  },
  {
    path: 'about',
    title: 'About Kamboh Tech Solutions | Software & Digital Growth',
    desc: 'A practical technology partner for growing businesses. We build smarter software and automate operations.',
    h1: 'About Kamboh Tech Solutions'
  },
  {
    path: 'insights',
    title: 'Insights & Engineering Blog | Kamboh Tech Solutions',
    desc: 'Technical insights on Next.js, Flutter, Firebase, Claude Code, Automation and SEO.',
    h1: 'Insights & Engineering Blog'
  }
];

pagesToCreate.forEach(page => {
  const dirPath = path.join(srcAppDir, page.path);
  fs.mkdirSync(dirPath, { recursive: true });
  
  const content = `import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${page.title}',
  description: '${page.desc}',
};

export default function Page() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-[var(--text-primary)]">
        ${page.h1}
      </h1>
      <p className="text-lg text-[var(--text-secondary)]">
        ${page.desc}
      </p>
      <div className="mt-8 p-6 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl">
        <p className="text-[var(--text-muted)] text-sm">
          Placeholder for actual content. Every page should contain genuinely different information, examples, problems, solutions and proof.
        </p>
      </div>
    </div>
  );
}
`;
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), content);
});

console.log('Pages created successfully.');
