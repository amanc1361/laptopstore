'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Cart } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';
import { formatRial, mediaUrl } from '@/src/lib/format';
import { Icon } from './icons';

export function CartManager({ cart, authenticated }: { cart: Cart; authenticated: boolean }) {
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const base = authenticated ? '/cart/items' : '/guest/cart/items';

  const mutate = (variantId: string, method: 'PATCH' | 'DELETE', quantity?: number) => startTransition(async () => {
    setMessage('');
    try {
      await storefrontFetch(`${base}/${encodeURIComponent(variantId)}`, {
        method,
        body: method === 'PATCH' ? JSON.stringify({ quantity }) : undefined,
      });
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'به‌روزرسانی سبد ممکن نشد.');
    }
  });

  return <div className="split"><section className="panel cart-lines">{cart.items.map((item) => <article className="lineitem" key={item.variant_id}>{item.image ? <img src={mediaUrl(item.image)} alt={item.name}/> : <span className="image-placeholder" aria-hidden="true">○</span>}<div><h3><Link href={`/product/${item.slug}`}>{item.name}</Link></h3>{item.variant_title && <p className="small">{item.variant_title}</p>}<span className="small"><bdi>{formatRial(item.unit_price_rial)}</bdi></span></div><div className="cart-line-actions"><div className="quantity" aria-label={`تعداد ${item.name}`}><button type="button" className="icon" disabled={pending || item.quantity <= 1} onClick={() => mutate(item.variant_id, 'PATCH', item.quantity - 1)}><Icon name="minus"/></button><bdi>{item.quantity}</bdi><button type="button" className="icon" disabled={pending || item.quantity >= item.available} onClick={() => mutate(item.variant_id, 'PATCH', item.quantity + 1)}><Icon name="plus"/></button></div><strong><bdi>{formatRial(item.total_rial)}</bdi></strong><button type="button" className="text-button danger" disabled={pending} onClick={() => mutate(item.variant_id, 'DELETE')}>حذف</button></div></article>)}{message && <p className="error-text" role="alert">{message}</p>}</section><aside className="panel stack cart-summary"><h2>خلاصه سفارش</h2><div className="summary-row"><span>تعداد کالا</span><strong><bdi>{cart.item_count}</bdi></strong></div><div className="summary-row"><span>جمع سبد</span><strong><bdi>{formatRial(cart.subtotal_rial)}</bdi></strong></div><p className="small">هزینه ارسال و تخفیف در مرحله بعد، بر اساس نشانی و روش ارسال محاسبه می‌شود.</p><Link className="btn primary" href={authenticated ? '/checkout' : '/login?next=/checkout'}>{authenticated ? 'ادامه فرایند خرید' : 'ورود و ادامه خرید'}</Link><Link className="btn" href="/shop">ادامه خرید</Link></aside></div>;
}
