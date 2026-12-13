import Link from 'next/link';
import type { Category, HeroSlide } from '@/src/domain/types';
import { mediaUrl } from '@/src/lib/format';

export function Hero({ slides }: { slides: HeroSlide[] }) {
  const active = slides.filter((slide) => slide.is_active).sort((a, b) => a.position - b.position);
  if (!active.length) return <section className="hero-empty" aria-labelledby="hero-empty-title"><div className="hero-empty-card"><h1 id="hero-empty-title">لپ‌تاپ مناسب کار شما، دقیق‌تر انتخاب می‌شود.</h1><p>اسلایدهای فعال پس از انتشار در پنل مدیریت جایگزین این تصویر برند می‌شوند؛ محصولات و قیمت‌ها فقط از فروشگاه دریافت می‌شوند.</p><Link className="btn primary" href="/shop">مشاهده لپ‌تاپ‌ها</Link></div><div className="hero-glass-rail" aria-hidden="true"><strong>SELECT</strong><span>LAPTOP</span><small>PERSONAL SHOPPING</small></div><Link className="hero-discovery" href="/shop"><span>انتخاب دقیق‌تر</span><strong>برند، مدل و مشخصات</strong><b aria-hidden="true">←</b></Link></section>;
  return <section className="hero-carousel" aria-label="پیشنهادهای فروشگاه">{active.map((slide, index) => <article className="api-hero" key={slide.id} id={`slide-${index + 1}`}>{slide.desktop_image_url && <picture>{slide.mobile_image_url && <source media="(max-width: 700px)" srcSet={mediaUrl(slide.mobile_image_url)}/>}<img src={mediaUrl(slide.desktop_image_url)} alt={slide.image_alt || ''}/></picture>}<div className="api-hero-shade"/><div className="hero-copy">{slide.eyebrow && <span className="eyebrow">{slide.eyebrow}</span>}<h1>{slide.title}</h1>{slide.description && <p>{slide.description}</p>}{slide.cta_href && slide.cta_label && <Link className="btn primary" href={slide.cta_href}>{slide.cta_label}</Link>}</div></article>)}</section>;
}

export function CategoryRail({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;
  return <nav className="categories" aria-label="دسته‌بندی محصولات">{categories.map((category) => <Link className="cat" key={category.id} href={`/category/${category.slug}`}>{category.image ? <img src={mediaUrl(category.image)} alt=""/> : <span className="category-orbit" aria-hidden="true">○</span>}<span>{category.name}</span>{category.count > 0 && <small>{category.count}</small>}</Link>)}</nav>;
}
