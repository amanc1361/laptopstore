import Link from 'next/link';

export default function NotFound() {
  return <div className="wrap narrow error-page"><div className="panel empty"><span className="empty-mark" aria-hidden="true">۴۰۴</span><h1>صفحه پیدا نشد</h1><p>نشانی واردشده وجود ندارد یا دیگر منتشر نشده است.</p><Link className="btn primary" href="/">بازگشت به خانه</Link></div></div>;
}
