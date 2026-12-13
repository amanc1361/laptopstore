import 'server-only';

import { cookies } from 'next/headers';
import type {
  Address,
  Cart,
  Category,
  CategoryBrand,
  FacetValue,
  Collection,
  ContentPage,
  HeroSlide,
  Order,
  Profile,
  Product,
  ProductPage,
  ReviewPage,
  ShippingQuote,
  StoreProfile,
} from '@/src/domain/types';

const BACKEND_URL = process.env.BACKEND_URL || process.env.COMMERCE_API_ORIGIN || 'http://localhost:18880';

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

type ApiOptions = RequestInit & { optional?: boolean };

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('madar_access')?.value;
  const requestHeaders = new Headers(options.headers);
  requestHeaders.set('Accept', 'application/json');
  requestHeaders.set('X-Commerce-Client', 'storefront');
  const cookieHeader = cookieStore.toString();
  if (cookieHeader) requestHeaders.set('Cookie', cookieHeader);
  if (accessToken) requestHeaders.set('Authorization', `Bearer ${accessToken}`);

  try {
    const response = await fetch(`${BACKEND_URL}${path}`, {
      ...options,
      headers: requestHeaders,
      cache: 'no-store',
    });
    if (!response.ok) {
      const problem = await response.json().catch(() => null);
      const code = problem?.error?.code || `http_${response.status}`;
      const message = problem?.error?.message || 'خطایی در ارتباط با فروشگاه رخ داد.';
      if (options.optional && [401, 403, 404].includes(response.status)) return null;
      throw new ApiError(response.status, code, message);
    }
    if (response.status === 204) return null;
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (options.optional) return null;
    throw new ApiError(503, 'service_unavailable', 'سرویس فروشگاه در حال حاضر در دسترس نیست.');
  }
}

const dataOf = <T>(value: { data: T } | null) => value?.data ?? null;

export const getStoreProfile = async () =>
  dataOf(await apiRequest<{ data: StoreProfile }>('/api/v1/store-profile', { optional: true }));

export const getPalette = async () =>
  dataOf(await apiRequest<{ data: string[] | null }>('/api/v1/storefront-palette', { optional: true }));

export const getHeroSlides = async () =>
  dataOf(await apiRequest<{ data: HeroSlide[] }>('/api/v1/hero-slides', { optional: true })) ?? [];

export const getCategories = async () =>
  dataOf(await apiRequest<{ data: Category[] }>('/api/v1/categories', { optional: true })) ?? [];

export const getCategoryBrands = async (slug: string) =>
  dataOf(
    await apiRequest<{ data: CategoryBrand[] }>(`/api/v1/categories/${encodeURIComponent(slug)}/brands`, {
      optional: true,
    }),
  ) ?? [];

export async function getCategoryFacets(slug: string, brand?: string, available?: boolean, attributes: Record<string, string[]> = {}) {
  const query = new URLSearchParams();
  if (brand) query.set('brand', brand);
  if (available !== undefined) query.set('available', String(available));
  for (const [key, values] of Object.entries(attributes)) {
    for (const value of values) query.append(key, value);
  }
  return dataOf(
    await apiRequest<{ data: FacetValue[] }>(
      `/api/v1/categories/${encodeURIComponent(slug)}/facets${query.size ? `?${query}` : ''}`,
      { optional: true },
    ),
  ) ?? [];
}

export const getCollections = async () =>
  dataOf(await apiRequest<{ data: Collection[] }>('/api/v1/collections', { optional: true })) ?? [];

export async function getProducts(params: Record<string, string | string[] | number | boolean | undefined> = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const item of value) if (item !== '') query.append(key, item);
    } else if (value !== undefined && value !== '') query.set(key, String(value));
  }
  return apiRequest<ProductPage>(`/api/v1/products?${query}`, { optional: true });
}

export const getProduct = async (slug: string) =>
  dataOf(await apiRequest<{ data: Product }>(`/api/v1/products/${encodeURIComponent(slug)}`, { optional: true }));

export const getRelatedProducts = async (slug: string) =>
  dataOf(
    await apiRequest<{ data: { product: Product; relation_type: string }[] }>(
      `/api/v1/products/${encodeURIComponent(slug)}/related`,
      { optional: true },
    ),
  ) ?? [];

export const getReviews = async (slug: string) =>
  dataOf(
    await apiRequest<{ data: ReviewPage }>(`/api/v1/products/${encodeURIComponent(slug)}/reviews`, {
      optional: true,
    }),
  );

export const isAuthenticated = async () => Boolean((await cookies()).get('madar_access')?.value);

export async function getCart() {
  const path = (await isAuthenticated()) ? '/api/v1/cart' : '/api/v1/guest/cart';
  return dataOf(await apiRequest<{ data: Cart }>(path, { optional: true }));
}

// Account data is loaded only for authenticated storefront sessions.
export const getProfile = async () =>
  dataOf(await apiRequest<{ data: Profile }>('/api/v1/me', { optional: true }));

export const getAddresses = async () =>
  dataOf(await apiRequest<{ data: Address[] }>('/api/v1/addresses', { optional: true })) ?? [];

export async function getShippingMethods(subtotal: number, province?: string) {
  const query = new URLSearchParams({ subtotal: String(subtotal) });
  if (province) query.set('province', province);
  return dataOf(
    await apiRequest<{ data: ShippingQuote[] }>(`/api/v1/shipping-methods?${query}`, { optional: true }),
  ) ?? [];
}

export const getOrders = async () =>
  dataOf(await apiRequest<{ data: Order[] }>('/api/v1/orders', { optional: true })) ?? [];

export const getOrder = async (id: string) =>
  dataOf(await apiRequest<{ data: Order }>(`/api/v1/orders/${encodeURIComponent(id)}`, { optional: true }));

export const getContentPage = async (slug: string) =>
  dataOf(
    await apiRequest<{ data: ContentPage }>(`/api/v1/content-pages/${encodeURIComponent(slug)}`, {
      optional: true,
    }),
  );

export async function getWishlist() {
  const response = await apiRequest<{ data?: { items?: unknown[] } | unknown[] }>('/api/v1/wishlist', { optional: true });
  if (!response?.data) return [];
  return Array.isArray(response.data) ? response.data : response.data.items ?? [];
}
