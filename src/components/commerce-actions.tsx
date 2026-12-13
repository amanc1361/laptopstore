'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { ProductVariant } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';
import { moneyAmount } from '@/src/lib/format';
import { Icon } from './icons';
import { SelectField } from './select-field';
import { Money } from './ui';

export function AddToCart({ productId, variants, authenticated, compact = false }: {
  productId: string;
  variants: ProductVariant[];
  authenticated: boolean;
  compact?: boolean;
}) {
  const available = variants.filter((item) => item.purchasable);
  const [variantId, setVariantId] = useState(available[0]?.id || variants[0]?.id || '');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const selected = variants.find((item) => item.id === variantId);

  const add = () => startTransition(async () => {
    setMessage('');
    if (!variantId) {
      setIsError(true);
      setMessage('برای این محصول تنوع قابل خریدی ثبت نشده است.');
      return;
    }
    try {
      const base = authenticated ? '/cart/items' : '/guest/cart/items';
      await storefrontFetch(base, { method: 'POST', body: JSON.stringify({ product_id: productId, variant_id: variantId, quantity: 1 }) });
      setIsError(false);
      setMessage('محصول به سبد خرید اضافه شد.');
      router.refresh();
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : 'افزودن محصول ممکن نشد.');
    }
  });

  if (compact) return <button type="button" className="icon primary" onClick={add} disabled={pending || !variantId} aria-label="افزودن به سبد خرید"><Icon name="plus"/></button>;

  return <div className="stack product-purchase">{variants.length > 1 && <SelectField className="variant-select" label="انتخاب مدل" value={variantId} onChange={setVariantId} options={variants.map((variant) => ({ value: variant.id, label: `${variant.title || variant.sku}${!variant.purchasable ? ' — ناموجود' : ''}`, disabled: !variant.purchasable }))}/>}<div className="summary-row"><Money value={moneyAmount(selected?.price)}/><button type="button" className="btn primary" onClick={add} disabled={pending || !selected?.purchasable}>{pending ? 'در حال افزودن…' : 'افزودن به سبد خرید'}</button></div>{message && <p className={isError ? 'form-message error-text' : 'form-message success-text'} role="status">{message}</p>}</div>;
}

export function WishlistButton({ productId, authenticated, initialActive = false }: { productId: string; authenticated: boolean; initialActive?: boolean }) {
  const [active, setActive] = useState(initialActive);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  return <button type="button" className="icon favorite" aria-pressed={active} disabled={pending} aria-label="افزودن به علاقه‌مندی‌ها" onClick={() => {
    if (!authenticated) { router.push('/login?next=/wishlist'); return; }
    startTransition(async () => {
      try {
        await storefrontFetch(`/wishlist/${encodeURIComponent(productId)}`, { method: active ? 'DELETE' : 'PUT' });
        setActive((value) => !value);
        if (initialActive && active) router.refresh();
      } catch { }
    });
  }}><Icon name="heart"/></button>;
}
