import Link from 'next/link';
import type { Category, HeroSlide } from '@/src/domain/types';
import { mediaUrl } from '@/src/lib/format';

export function ShowcaseHero({ slides, categories }: { slides: HeroSlide[]; categories: Category[] }) {
  const slide = slides.filter((item) => item.is_active).sort((a, b) => a.position - b.position)[0];
  const image = slide?.desktop_image_url ? mediaUrl(slide.desktop_image_url) : '/media/select-graphite-hero.webp';
  const title = slide?.title || 'لپ‌تاپ بعدی‌ات را درست انتخاب کن.';
  const description = slide?.description || 'مدل‌ها را بر اساس برند، قیمت و مشخصات فنی بررسی کنید. اطلاعات هر محصول از فروشگاه دریافت می‌شود.';
  const action = slide?.cta_href && slide.cta_label ? { href: slide.cta_href, label: slide.cta_label } : { href: '/shop', label: 'مشاهده لپ‌تاپ‌ها' };

  return <section className="showcase-hero" aria-labelledby="showcase-title">
    <picture className="showcase-backdrop">{slide?.mobile_image_url && <source media="(max-width: 700px)" srcSet={mediaUrl(slide.mobile_image_url)}/>}<img src={image} alt={slide?.image_alt || 'لپ‌تاپ روی میز کار'} fetchPriority="high"/></picture>
    <div className="showcase-grid">
      <div className="showcase-intro" data-enter>
        <h1 id="showcase-title">{title}</h1>
        <p>{description}</p>
        <Link className="btn primary" href={action.href}>{action.label}<span aria-hidden="true">←</span></Link>
      </div>
      <div className="showcase-side" data-enter>
        <Link className="showcase-side-card" href="/shop#filters"><span>برند، مدل و مشخصات</span><strong>فیلترهای تخصصی</strong><span className="showcase-arrow" aria-hidden="true">↗</span></Link>
        {categories[0] && <Link className="showcase-side-card showcase-side-card-alt" href={`/category/${categories[0].slug}`}><span>شروع از دسته‌بندی</span><strong>{categories[0].name}</strong><span className="showcase-arrow" aria-hidden="true">↗</span></Link>}
      </div>
    </div>
  </section>;
}
