import { NextResponse } from 'next/server'


export function middleware(request) {
  // console.log("🌐 Middleware is running");

  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Root path
  if (pathname === '/') {
    const redirectUrl = token
      ? new URL('/en/dashboards/crm', request.url)
      : new URL('/en/login', request.url);

    return NextResponse.redirect(redirectUrl);
  }

  // Protect /en/dashboards/crm
  if (pathname === '/en/dashboards/crm') {
    if (!token) {
      return NextResponse.redirect(new URL('/en/login', request.url));
    }

    return NextResponse.next();
  }

  // Redirect from login page if already logged in
  if (pathname === '/en/login' && token) {
    return NextResponse.redirect(new URL('/en/dashboards/crm', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/en/login', '/en/dashboards/crm'],
};

