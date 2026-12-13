'use client';

import { FormEvent, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { Address, Order, ShippingQuote } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';
import { formatRial } from '@/src/lib/format';
import { SelectMark } from '@/src/components/brand-mark';

type Promotion = { code: string; name: string; kind: string; amount_rial: number; total_rial: number };

export function CheckoutForm({ addresses, initialShipping, subtotal }: { addresses: Address[]; initialShipping: ShippingQuote[]; subtotal: number }) {
  const [addressId, setAddressId] = useState(addresses[0]?.id || '');
  const [methods, setMethods] = useState(initialShipping);
  const [shippingCode, setShippingCode] = useState(initialShipping[0]?.code || '');
  const [promotionCode, setPromotionCode] = useState('');
  const [promotion, setPromotion] = useState<Promotion | null>(null);
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const idempotencyKey = useRef(crypto.randomUUID());
  const router = useRouter();

  const changeAddress = (id: string) => {
    setAddressId(id);
    setPromotion(null);
    const address = addresses.find((item) => item.id === id);
    if (!address) return;
    startTransition(async () => {
      try {
        const result = await storefrontFetch<{ data: ShippingQuote[] }>(`/shipping-methods?subtotal=${subtotal}&province=${encodeURIComponent(address.province)}`);
        const nextMethods = result?.data || [];
        setMethods(nextMethods);
        setShippingCode(nextMethods[0]?.code || '');
      } catch (error) { setMessage(error instanceof Error ? error.message : 'دریافت روش‌های ارسال ممکن نشد.'); }
    });
  };

  const quotePromotion = () => startTransition(async () => {
    setMessage('');
    try {
      const result = await storefrontFetch<{ data: Promotion }>('/promotions/quote', { method: 'POST', body: JSON.stringify({ code: promotionCode, shipping_method: shippingCode, address_id: addressId }) });
      setPromotion(result?.data || null);
    } catch (error) { setPromotion(null); setMessage(error instanceof Error ? error.message : 'کد تخفیف قابل اعمال نیست.'); }
  });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const note = new FormData(event.currentTarget).get('note');
    startTransition(async () => {
      setMessage('');
      try {
        const result = await storefrontFetch<{ data: Order }>('/orders', {
          method: 'POST',
          headers: { 'Idempotency-Key': idempotencyKey.current },
          body: JSON.stringify({ address_id: addressId, shipping_method: shippingCode, promotion_code: promotion?.code || undefined, note }),
        });
        const order = result?.data;
        if (!order) throw new Error('پاسخ سفارش معتبر نبود.');
        idempotencyKey.current = crypto.randomUUID();
        if (order.payment_url) window.location.assign(order.payment_url);
        else { router.push(`/orders/${order.id}`); router.refresh(); }
      } catch (error) { setMessage(error instanceof Error ? error.message : 'ثبت سفارش ممکن نشد.'); }
    });
  };

  const selectedShipping = methods.find((item) => item.code === shippingCode);
  return <form className="checkout-layout" onSubmit={submit}><div className="stack checkout-steps"><section className="panel stack checkout-step"><header><span>01</span><div><small>تحویل سفارش</small><h2>نشانی تحویل</h2></div></header>{addresses.map((address) => <label className="choice-card" key={address.id}><input type="radio" name="address_id" value={address.id} checked={addressId === address.id} onChange={() => changeAddress(address.id)}/><span><strong>{address.title || address.recipient_name}</strong><small>{address.province}، {address.city}، {address.address}</small></span></label>)}</section><section className="panel stack checkout-step"><header><span>02</span><div><small>زمان و هزینه</small><h2>روش ارسال</h2></div></header>{methods.length ? methods.map((method) => <label className="choice-card" key={method.code}><input type="radio" name="shipping_method" value={method.code} checked={shippingCode === method.code} onChange={() => { setShippingCode(method.code); setPromotion(null); }}/><span><strong>{method.title}</strong><small>{method.description}</small></span><bdi>{formatRial(method.price_rial)}</bdi></label>) : <p>برای این نشانی روش ارسال فعالی وجود ندارد.</p>}</section><section className="panel stack checkout-step"><header><span>03</span><div><small>جزئیات تکمیلی</small><h2>یادداشت سفارش</h2></div></header><textarea name="note" maxLength={1000} placeholder="توضیحات لازم برای سفارش (اختیاری)"/></section></div><aside className="panel stack checkout-summary"><div className="checkout-summary-mark"><SelectMark/><small>SELECT ORDER</small></div><h2>خلاصه پرداخت</h2><div className="summary-row"><span>جمع سبد</span><strong><bdi>{formatRial(subtotal)}</bdi></strong></div><div className="summary-row"><span>ارسال</span><strong><bdi>{selectedShipping ? formatRial(selectedShipping.price_rial) : '—'}</bdi></strong></div>{promotion && <div className="summary-row success-text"><span>{promotion.name}</span><strong>− <bdi>{formatRial(promotion.amount_rial)}</bdi></strong></div>}<div className="promo-row"><input value={promotionCode} onChange={(event) => setPromotionCode(event.target.value)} placeholder="کد تخفیف" pattern="[A-Za-z0-9_-]{3,32}"/><button type="button" className="btn" disabled={pending || !shippingCode || promotionCode.length < 3} onClick={quotePromotion}>اعمال</button></div><button className="btn primary auth-submit" type="submit" disabled={pending || !addressId || !shippingCode}><span>{pending ? 'در حال پردازش…' : 'ثبت سفارش و ادامه پرداخت'}</span><b aria-hidden="true">←</b></button><p className="small">وضعیت پرداخت فقط پس از تأیید بک‌اند نمایش داده می‌شود.</p>{message && <p className="error-text" role="alert">{message}</p>}</aside></form>;
}
