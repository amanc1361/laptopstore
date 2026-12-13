import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ProductGrid } from '@/src/components/products';
import { PageHeader } from '@/src/components/ui';
import type { ProductSummary } from '@/src/domain/types';
import { getWishlist, isAuthenticated } from '@/src/lib/api';

export const metadata: Metadata = { title: 'علاقه‌مندی‌ها' };

function isProduct(value: unknown): value is ProductSummary {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && typeof item.slug === 'string' && typeof item.name === 'string' && typeof item.available === 'boolean';
}

export default async function WishlistPage() {
  if (!(await isAuthenticated())) redirect('/login?next=/wishlist');
  const rawItems = await getWishlist();
  const products = rawItems.map((item) => {
    if (isProduct(item)) return item;
    if (item && typeof item === 'object' && isProduct((item as Record<string, unknown>).product)) return (item as { product: ProductSummary }).product;
    return null;
  }).filter((item): item is ProductSummary => item !== null);
  return <div className="wrap"><PageHeader title="علاقه‌مندی‌ها" description="محصولاتی که برای بعد نگه داشته‌اید."/><ProductGrid products={products} authenticated emptyTitle="فهرست علاقه‌مندی‌ها خالی است" wishlistedIds={products.map((item) => item.id)}/></div>;
}
