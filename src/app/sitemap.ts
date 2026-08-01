import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.kambohtechsolutions.com'; // Adjust to actual domain later

  const staticRoutes = [
    '',
    '/about',
    '/process',
    '/work',
    '/insights',
    '/contact',
  ];

  const servicesRoutes = [
    '/services/mobile-app-development',
    '/services/web-application-development',
    '/services/frontend-development',
    '/services/backend-api-development',
    '/services/ai-automation',
    '/services/claude-code-development',
    '/services/seo',
  ];

  const industryRoutes = [
    '/industries/local-service-businesses',
    '/industries/ecommerce',
    '/industries/education',
    '/industries/restaurants',
    '/industries/startups',
  ];

  const allRoutes = [...staticRoutes, ...servicesRoutes, ...industryRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
