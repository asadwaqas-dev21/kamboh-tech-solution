import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';

  // Legacy WordPress Redirects (301)
  const legacyRedirects: Record<string, string> = {
    '/services/web-development/': '/services/web-application-development',
    '/services/software-development/': '/services',
    '/portfolio-category/web-design/': '/work',
    '/portfolios/analytic-solutions/': '/work',
  };

  const pathname = request.nextUrl.pathname;
  
  if (legacyRedirects[pathname]) {
    url.pathname = legacyRedirects[pathname];
    return NextResponse.redirect(url, 301);
  }

  // Legacy WordPress 410 Gone URLs
  if (
    pathname === '/digital-tharmomiter' || 
    pathname.startsWith('/portfolio/') || 
    (pathname.startsWith('/services/') && !pathname.match(/^\/services\/(web-application-development|mobile-app-development|frontend-development|backend-api-development|ai-automation|claude-code-development|seo)$/) && pathname !== '/services')
  ) {
    return new NextResponse('410 Gone - This page has been permanently removed.', { status: 410 });
  }

  // Use 301 redirect to drive traffic to URLS with the same domain and sub domain (www to non-www)
  if (hostname.startsWith('www.')) {
    const nonWwwHostname = hostname.replace(/^www\./, '');
    url.host = nonWwwHostname;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware to all routes except API, static files, images, etc.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
