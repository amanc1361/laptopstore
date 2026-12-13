import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { RetryPayment } from '@/src/components/payment-action';
import { PageHeader } from '@/src/components/ui';
import { getOrder, isAuthenticated } from '@/src/lib/api';
import { formatDate, formatRial } from '@/src/lib/format';

export const metadata: Metadata = { title: 'جزئیات سفارش' };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) redirect('/login?next=/orders');
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();
  const canRetry = !['paid', 'completed'].includes(order.payment_status.toLowerCase());
  return <div className="wrap"><PageHeader title={`سفارش #${order.number}`} description={`ثبت‌شده در ${formatDate(order.created_at)}`}/><div className="split"><section className="panel stack"><div className="order-status"><div><small>وضعیت سفارش</small><strong>{order.status}</strong></div><div><small>وضعیت پرداخت</small><strong>{order.payment_status}</strong></div>{order.tracking_code && <div><small>کد رهگیری</small><strong><bdi>{order.tracking_code}</bdi></strong></div>}</div><h2>اقلام سفارش</h2>{order.items.map((item) => <div className="order-item summary-row" key={item.id}><div><strong>{item.product_name}</strong><small>{item.variant_title} · تعداد <bdi>{item.quantity}</bdi></small></div><bdi>{formatRial(item.line_total_rial)}</bdi></div>)}</section><aside className="panel stack"><h2>خلاصه مالی</h2><div className="summary-row"><span>جمع کالاها</span><bdi>{formatRial(order.subtotal_rial)}</bdi></div><div className="summary-row"><span>ارسال</span><bdi>{formatRial(order.shipping_rial)}</bdi></div>{order.discount_rial > 0 && <div className="summary-row"><span>تخفیف</span><bdi>− {formatRial(order.discount_rial)}</bdi></div>}<div className="summary-row"><strong>مبلغ نهایی</strong><strong><bdi>{formatRial(order.total_rial)}</bdi></strong></div>{order.address && <div className="order-address"><h3>نشانی تحویل</h3><p>{order.address.province}، {order.address.city}، {order.address.address}</p></div>}{canRetry && <RetryPayment orderId={order.id}/>}</aside></div></div>;
}
