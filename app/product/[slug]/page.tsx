import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AddToCart, WishlistButton } from '@/src/components/commerce-actions';
import { CompareButton } from '@/src/components/compare-button';
import { ProductGrid } from '@/src/components/products';
import { Breadcrumb, Money, SectionHeader } from '@/src/components/ui';
import { getProduct, getRelatedProducts, getReviews, isAuthenticated } from '@/src/lib/api';
import { formatDate, mediaUrl, moneyAmount } from '@/src/lib/format';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: 'محصول پیدا نشد' };
  return {
    title: product.seo?.title || product.name,
    description: product.seo?.description || product.shortDescription,
    alternates: product.seo?.canonicalUrl ? { canonical: product.seo.canonicalUrl } : undefined,
    robots: product.seo?.robots,
    openGraph: product.seo?.ogImage ? { images: [product.seo.ogImage] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, related, reviews, authenticated] = await Promise.all([
    getProduct(slug),
    getRelatedProducts(slug),
    getReviews(slug),
    isAuthenticated(),
  ]);
  if (!product) notFound();
  const images = product.images?.length ? [...product.images].sort((a, b) => a.position - b.position) : product.image ? [{ url: product.image, alt: product.name, primary: true, position: 0, variantId: '', optionLabel: '' }] : [];
  const primary = images.find((image) => image.primary) || images[0];

  return <div className="wrap"><div className="product-breadcrumb"><Breadcrumb title={product.name}/></div><section className="product"><div className="panel product-gallery"><div className="stage">{primary ? <img src={mediaUrl(primary.url)} alt={primary.alt || product.name}/> : <span className="image-placeholder" aria-hidden="true">○</span>}</div>{images.length > 1 && <div className="product-thumbs">{images.map((image) => <a href={mediaUrl(image.url)} key={`${image.url}-${image.position}`}><img src={mediaUrl(image.url)} alt={image.alt || product.name}/></a>)}</div>}</div><article className="panel stack product-info"><div className="product-title-row"><div>{product.brand && <span className="eyebrow dark-eyebrow">{product.brand}</span>}<h1>{product.name}</h1>{product.model && <p><bdi>{product.model}</bdi></p>}</div><WishlistButton productId={product.id} authenticated={authenticated}/></div>{product.shortDescription && <p>{product.shortDescription}</p>}<div className="stock-line"><span className={product.available ? 'stock available' : 'stock unavailable'}>{product.available ? 'موجود' : 'ناموجود'}</span><Money value={moneyAmount(product.price)}/></div><AddToCart productId={product.id} variants={product.variants || []} authenticated={authenticated}/><CompareButton slug={product.slug} name={product.name}/>{product.service_info && <dl className="service-info">{product.service_info.warranty_provider && <div><dt>گارانتی</dt><dd>{product.service_info.warranty_provider}{product.service_info.warranty_months ? `، ${product.service_info.warranty_months} ماه` : ''}</dd></div>}{product.service_info.installation && <div><dt>نصب</dt><dd>{product.service_info.installation}</dd></div>}{product.service_info.box_contents && <div><dt>محتویات جعبه</dt><dd>{product.service_info.box_contents}</dd></div>}</dl>}</article></section>{product.description && <section className="section panel content-copy"><h2>معرفی محصول</h2><p>{product.description}</p></section>}{product.specifications?.length > 0 && <section className="section"><SectionHeader title="مشخصات فنی"/><dl className="spec-table">{product.specifications.map((spec) => <div key={spec.code || `${spec.name}-${spec.value}`}><dt>{spec.name}</dt><dd>{spec.value}</dd></div>)}</dl></section>}{reviews && <section className="section"><SectionHeader title="دیدگاه خریداران" description={reviews.summary.count ? `میانگین امتیاز ${reviews.summary.average} از ۵، بر اساس ${reviews.summary.count} دیدگاه` : 'هنوز دیدگاهی منتشر نشده است.'}/>{reviews.items.length > 0 && <div className="review-grid">{reviews.items.map((review) => <article className="panel stack" key={review.id}><div className="summary-row"><strong>{review.title}</strong><span aria-label={`${review.rating} از ۵`}>{'★'.repeat(review.rating)}</span></div><p>{review.body}</p><small>{review.reviewer_name} · {formatDate(review.created_at)}{review.verified_purchase ? ' · خریدار تأییدشده' : ''}</small>{review.admin_reply && <div className="admin-reply"><strong>پاسخ فروشگاه</strong><p>{review.admin_reply}</p></div>}</article>)}</div>}</section>}{related.length > 0 && <section className="section"><SectionHeader title="محصولات مرتبط"/><ProductGrid products={related.map((item) => item.product)} authenticated={authenticated}/></section>}</div>;
}
