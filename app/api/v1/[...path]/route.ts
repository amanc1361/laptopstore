import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.BACKEND_URL || process.env.COMMERCE_API_ORIGIN || 'http://localhost:18880';
const ACCESS_COOKIE = 'madar_access';

type RouteContext = { params: Promise<{ path: string[] }> };

const responseCookies = (headers: Headers) => {
  const enhanced = headers as Headers & { getSetCookie?: () => string[] };
  return enhanced.getSetCookie?.() ?? (headers.get('set-cookie') ? [headers.get('set-cookie') as string] : []);
};

function upstreamHeaders(request: NextRequest, accessToken?: string) {
  const headers = new Headers(request.headers);
  headers.delete('host');
  headers.delete('content-length');
  headers.set('X-Commerce-Client', 'storefront');
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
  else headers.delete('authorization');
  return headers;
}

async function handler(request: NextRequest, context: RouteContext) {
  const { path } = await context.params;
  const apiPath = path.map(encodeURIComponent).join('/');
  const target = `${BACKEND_URL}/api/v1/${apiPath}${request.nextUrl.search}`;
  const body = ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer();
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;

  const send = (token?: string) => fetch(target, {
    method: request.method,
    headers: upstreamHeaders(request, token),
    body,
    redirect: 'manual',
    cache: 'no-store',
  });

  let upstream: Response;
  let renewedToken: string | undefined;
  let refreshCookies: string[] = [];

  try {
    upstream = await send(accessToken);
    const isAuthRoute = path[0] === 'auth';
    if (upstream.status === 401 && !isAuthRoute && request.cookies.size > 0) {
      const refresh = await fetch(`${BACKEND_URL}/api/v1/auth/refresh`, {
        method: 'POST',
        headers: upstreamHeaders(request),
        cache: 'no-store',
      });
      if (refresh.ok) {
        const tokenBody = await refresh.clone().json().catch(() => null);
        renewedToken = tokenBody?.access_token;
        refreshCookies = responseCookies(refresh.headers);
        if (renewedToken) upstream = await send(renewedToken);
      }
    }
  } catch {
    return NextResponse.json(
      { error: { code: 'service_unavailable', message: 'سرویس فروشگاه در حال حاضر در دسترس نیست.' } },
      { status: 503 },
    );
  }

  const responseHeaders = new Headers();
  for (const [key, value] of upstream.headers) {
    if (!['content-length', 'content-encoding', 'connection', 'set-cookie'].includes(key.toLowerCase())) {
      responseHeaders.set(key, value);
    }
  }
  for (const value of [...refreshCookies, ...responseCookies(upstream.headers)]) {
    responseHeaders.append('set-cookie', value);
  }

  const isTokenResponse = path.join('/') === 'auth/otp/verify' || path.join('/') === 'auth/refresh';
  if (isTokenResponse && upstream.ok) {
    const tokenBody = await upstream.clone().json().catch(() => null);
    renewedToken = tokenBody?.access_token || renewedToken;
  }
  const response = new NextResponse(upstream.body, { status: upstream.status, headers: responseHeaders });
  if (renewedToken) {
    response.cookies.set(ACCESS_COOKIE, renewedToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 15 * 60,
    });
  }
  if (path.join('/') === 'auth/logout' || upstream.status === 401) response.cookies.delete(ACCESS_COOKIE);
  return response;
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
