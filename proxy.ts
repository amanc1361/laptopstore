import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || process.env.COMMERCE_API_ORIGIN || 'http://localhost:18880';
const protectedPaths = ['/account', '/checkout', '/orders', '/wishlist'];

function expiresSoon(token: string) {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
    return typeof payload.exp === 'number' && payload.exp * 1000 < Date.now() + 60_000;
  } catch {
    return false;
  }
}

function setCookieValues(headers: Headers) {
  const enhanced = headers as Headers & { getSetCookie?: () => string[] };
  return enhanced.getSetCookie?.() ?? (headers.get('set-cookie') ? [headers.get('set-cookie') as string] : []);
}

export async function proxy(request: NextRequest) {
  const currentToken = request.cookies.get('madar_access')?.value;
  const protectedRoute = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path));
  const shouldRefresh = (Boolean(currentToken) && expiresSoon(currentToken as string)) || (!currentToken && protectedRoute && request.cookies.size > 0);
  if (!shouldRefresh) return NextResponse.next();

  try {
    const refresh = await fetch(`${BACKEND_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: { Cookie: request.headers.get('cookie') || '', 'X-Commerce-Client': 'storefront', Accept: 'application/json' },
      cache: 'no-store',
    });
    if (refresh.ok) {
      const payload = await refresh.json();
      const token = payload?.access_token;
      if (token) {
        const requestHeaders = new Headers(request.headers);
        const cookies = new Map(request.cookies.getAll().map((item) => [item.name, item.value]));
        cookies.set('madar_access', token);
        requestHeaders.set('cookie', [...cookies].map(([name, value]) => `${name}=${value}`).join('; '));
        const response = NextResponse.next({ request: { headers: requestHeaders } });
        for (const value of setCookieValues(refresh.headers)) response.headers.append('set-cookie', value);
        response.cookies.set('madar_access', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 15 * 60 });
        return response;
      }
    }
  } catch { }

  if (protectedRoute) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', `${request.nextUrl.pathname}${request.nextUrl.search}`);
    const response = NextResponse.redirect(login);
    response.cookies.delete('madar_access');
    return response;
  }
  const response = NextResponse.next();
  response.cookies.delete('madar_access');
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|media).*)'],
};
