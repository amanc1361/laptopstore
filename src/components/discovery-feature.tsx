import Link from 'next/link';

export function DiscoveryFeature() {
  return <section className="atelier-story section" aria-labelledby="atelier-story-title">
    <div className="atelier-story-image"><img src="/media/select-graphite-detail.webp" alt="لپ‌تاپ باز روی میز کار" loading="lazy"/></div>
    <div className="atelier-story-copy">
      <h2 id="atelier-story-title">انتخاب، از جزئیات شروع می‌شود.</h2>
      <p>مدل‌ها را با مشخصات و قیمت‌های ثبت‌شده در فروشگاه بررسی کنید و گزینه‌های مناسب خود را کنار هم بگذارید.</p>
      <div className="atelier-story-actions"><Link className="btn primary" href="/shop">جست‌وجوی لپ‌تاپ‌ها <span aria-hidden="true">←</span></Link><Link className="atelier-story-link" href="/compare">مقایسه مدل‌ها <span aria-hidden="true">↗</span></Link></div>
    </div>
  </section>;
}
