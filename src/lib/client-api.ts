'use client';

export class StorefrontError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

export async function storefrontFetch<T>(path: string, options: RequestInit = {}): Promise<T | null> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');
  headers.set('X-Commerce-Client', 'storefront');
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(`/api/v1${path}`, { ...options, headers, credentials: 'include' });
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) {
      const current = `${window.location.pathname}${window.location.search}`;
      window.location.assign(`/login?next=${encodeURIComponent(current)}`);
    }
    throw new StorefrontError(response.status, payload?.error?.code || `http_${response.status}`, payload?.error?.message || 'انجام درخواست ممکن نشد.');
  }
  return payload as T;
}
