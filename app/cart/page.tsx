import type { Metadata } from 'next';
import { CartManager } from '@/src/components/cart-manager';
import { EmptyState, PageHeader, ServiceNotice } from '@/src/components/ui';
import { getCart, isAuthenticated } from '@/src/lib/api';

export const metadata: Metadata = { title: 'سبد خرید' };

export default async function CartPage() {
  const [cart, authenticated] = await Promise.all([getCart(), isAuthenticated()]);
  return <div className="wrap"><PageHeader title="سبد خرید" description="تعداد و مدل کالاها را پیش از ادامه بررسی کنید."/>{cart === null ? <ServiceNotice/> : cart.items.length ? <CartManager cart={cart} authenticated={authenticated}/> : <EmptyState title="سبد خرید خالی است" description="محصولات مورد نظرتان را از فروشگاه به سبد اضافه کنید."/>}</div>;
}
