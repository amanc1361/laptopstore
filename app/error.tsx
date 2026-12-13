'use client';

import { useEffect } from 'react';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <div className="wrap narrow error-page"><div className="panel empty"><span className="empty-mark" aria-hidden="true">!</span><h1>نمایش صفحه ممکن نشد</h1><p>ارتباط را بررسی کنید و دوباره تلاش کنید.</p><button className="btn primary" onClick={reset}>تلاش دوباره</button></div></div>;
}
