import { CategoryRail } from '@/src/components/home';
import { ShowcaseHero } from '@/src/components/showcase-hero';
import { DiscoveryFeature } from '@/src/components/discovery-feature';
import { ProductGrid } from '@/src/components/products';
import { SectionHeader, ServiceNotice } from '@/src/components/ui';
import { getCategories, getCollections, getHeroSlides, getProducts, isAuthenticated } from '@/src/lib/api';

export default async function HomePage() {
  const [slides, categories, collections, latest, authenticated] = await Promise.all([
    getHeroSlides(),
    getCategories(),
    getCollections(),
    getProducts({ limit: 8, sort: 'newest' }),
    isAuthenticated(),
  ]);
  return <div className="wrap home-page"><ShowcaseHero slides={slides} categories={categories}/><DiscoveryFeature/>{categories.length > 0 && <section className="section"><SectionHeader title="دسته‌بندی‌ها" description="مسیر مناسب برای پیدا کردن محصول را انتخاب کنید."/><CategoryRail categories={categories}/></section>}{latest === null ? <ServiceNotice/> : <section className="section"><SectionHeader title="تازه‌ترین محصولات" href="/shop"/><ProductGrid products={latest.data} authenticated={authenticated}/></section>}{collections.filter((collection) => collection.is_active).sort((a, b) => a.position - b.position).map((collection) => <section className="section collection-section" key={collection.id}><SectionHeader title={collection.title} href={`/collections#${collection.slug}`}/><ProductGrid products={collection.products} authenticated={authenticated}/></section>)}</div>;
}
