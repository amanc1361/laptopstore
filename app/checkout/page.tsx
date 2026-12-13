import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CheckoutForm } from '@/src/components/checkout-form';
import { EmptyState, PageHeader, ServiceNotice } from '@/src/components/ui';
import { getAddresses, getCart, getShippingMethods, isAuthenticated } from '@/src/lib/api';

export const metadata: Metadata = { title: 'تکمیل سفارش' };

export default async function CheckoutPage() {
  if (!(await isAuthenticated())) redirect('/login?next=/checkout');
  const [cart, addresses] = await Promise.all([getCart(), getAddresses()]);
  if (cart === null) return <div className="wrap"><PageHeader title="تکمیل سفارش"/><ServiceNotice/></div>;
  if (!cart.items.length) return <div className="wrap"><PageHeader title="تکمیل سفارش"/><EmptyState title="سبد خرید خالی است" description="پیش از تکمیل سفارش، محصولی به سبد اضافه کنید."/></div>;
  if (!addresses.length) return <div className="wrap"><PageHeader title="تکمیل سفارش"/><div className="panel empty"><h2>ابتدا نشانی تحویل را ثبت کنید</h2><p>برای محاسبه روش و هزینه ارسال، یک نشانی معتبر لازم است.</p><Link className="btn primary" href="/account">ثبت نشانی در حساب کاربری</Link></div></div>;
  const shipping = await getShippingMethods(cart.subtotal_rial, addresses[0].province);
  return <div className="wrap checkout-page"><header className="checkout-intro"><div><span>CHECKOUT / 03</span><h1>آخرین قدم<br/>تا انتخاب شما.</h1></div><p>نشانی، روش ارسال و خلاصه پرداخت را مرور کنید. مبلغ و موجودی نهایی مستقیماً توسط فروشگاه تأیید می‌شود.</p><div className="checkout-progress" aria-label="مراحل خرید"><span className="done">سبد خرید</span><span className="active">ارسال و پرداخت</span><span>تأیید نهایی</span></div></header><CheckoutForm addresses={addresses} initialShipping={shipping} subtotal={cart.subtotal_rial}/></div>;
}
