import Link from 'next/link';
import { formatRial } from '@/src/lib/format';

export function Money({ value, unavailable = 'برای قیمت تماس بگیرید' }: { value: number | null; unavailable?: string }) {
  return value === null ? <span className="small">{unavailable}</span> : <span className="money"><bdi>{formatRial(value)}</bdi></span>;
}

export function EmptyState({ title, description, href = '/shop', action = 'مشاهده فروشگاه' }: {
  title: string;
  description: string;
  href?: string;
  action?: string;
}) {
  return <div className="panel empty"><span className="empty-mark" aria-hidden="true">○</span><h2>{title}</h2><p>{description}</p><Link className="btn primary" href={href}>{action}</Link></div>;
}

export function Breadcrumb({ title }: { title: string }) {
  return <div className="crumb"><Link href="/">خانه</Link><span aria-hidden="true">‹</span><span>{title}</span></div>;
}

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return <div className="pagetop"><Breadcrumb title={title}/><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

export function SectionHeader({ title, description, href }: { title: string; description?: string; href?: string }) {
  return <div className="head"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{href && <Link className="pill" href={href}>مشاهده همه</Link>}</div>;
}

export function ServiceNotice() {
  return <div className="panel service-notice" role="status"><strong>ارتباط با فروشگاه برقرار نیست</strong><p>پس از در دسترس قرار گرفتن سرویس، اطلاعات واقعی همین‌جا نمایش داده می‌شود.</p><a className="btn primary" href="?retry=1">تلاش دوباره</a></div>;
}
