import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';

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
