import type { Metadata } from 'next';
import { ProductGrid } from '@/src/components/products';
import { EmptyState, PageHeader, SectionHeader } from '@/src/components/ui';
import { getCollections, isAuthenticated } from '@/src/lib/api';

export const metadata: Metadata = { title: 'مجموعه‌ها' };

export default async function CollectionsPage() {
  const [collections, authenticated] = await Promise.all([getCollections(), isAuthenticated()]);
  const active = collections.filter((item) => item.is_active).sort((a, b) => a.position - b.position);
  return <div className="wrap"><PageHeader title="مجموعه‌ها" description="انتخاب‌های گردآوری‌شده فروشگاه"/>{active.length ? active.map((collection) => <section className="section" id={collection.slug} key={collection.id}><SectionHeader title={collection.title}/><ProductGrid products={collection.products} authenticated={authenticated}/></section>) : <EmptyState title="مجموعه‌ای برای نمایش نیست" description="فعلاً مجموعه‌ای در فروشگاه در دسترس نیست. می‌توانید همه محصولات را ببینید."/>}</div>;
}
