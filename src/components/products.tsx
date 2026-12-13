import Link from 'next/link';
import type { ProductSummary, ProductVariant } from '@/src/domain/types';
import { moneyAmount, mediaUrl } from '@/src/lib/format';
import { AddToCart, WishlistButton } from './commerce-actions';
import { CompareButton } from './compare-button';
import { EmptyState, Money } from './ui';

type CardProduct = ProductSummary & { variants?: ProductVariant[] };

export function ProductCard({ product, authenticated, wishlisted = false }: { product: CardProduct; authenticated: boolean; wishlisted?: boolean }) {
  const variants = product.variants || [];
  return <article className="card"><Link className="card-media" href={`/product/${product.slug}`}>{product.image ? <img src={mediaUrl(product.image)} alt={product.name} loading="lazy"/> : <span className="image-placeholder" aria-hidden="true">○</span>}</Link><WishlistButton productId={product.id} authenticated={authenticated} initialActive={wishlisted}/><CompareButton slug={product.slug} name={product.name} compact/><div className="card-copy">{product.model && <span className="small"><bdi>{product.model}</bdi></span>}<h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3><div className="row"><Money value={moneyAmount(product.price)}/>{variants.length > 0 ? <AddToCart productId={product.id} variants={variants} authenticated={authenticated} compact/> : <Link className="icon primary" href={`/product/${product.slug}`} aria-label="مشاهده محصول">+</Link>}</div></div></article>;
}

export function ProductGrid({ products, authenticated, emptyTitle = 'محصولی ثبت نشده است', emptyDescription = 'فعلاً محصولی در این بخش برای نمایش نیست. می‌توانید فروشگاه را بررسی کنید.', wishlistedIds = [] }: { products: CardProduct[]; authenticated: boolean; emptyTitle?: string; emptyDescription?: string; wishlistedIds?: string[] }) {
  if (!products.length) return <EmptyState title={emptyTitle} description={emptyDescription}/>;
  return <div className="grid">{products.map((product) => <ProductCard key={product.id} product={product} authenticated={authenticated} wishlisted={wishlistedIds.includes(product.id)}/>)}</div>;
}
