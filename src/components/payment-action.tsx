'use client';

import { useRef, useState, useTransition } from 'react';
import type { Order } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';

export function RetryPayment({ orderId }: { orderId: string }) {
  const key = useRef(crypto.randomUUID());
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  return <div><button className="btn primary" type="button" disabled={pending} onClick={() => startTransition(async () => {
    setMessage('');
    try {
      const result = await storefrontFetch<{ data: Order }>(`/orders/${encodeURIComponent(orderId)}/payment`, { method: 'POST', headers: { 'Idempotency-Key': key.current } });
      if (result?.data.payment_url) window.location.assign(result.data.payment_url);
      else setMessage('درگاه پرداخت برای این سفارش در دسترس نیست.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'شروع پرداخت ممکن نشد.'); }
  })}>{pending ? 'در حال اتصال…' : 'تلاش دوباره برای پرداخت'}</button>{message && <p className="error-text" role="alert">{message}</p>}</div>;
}
