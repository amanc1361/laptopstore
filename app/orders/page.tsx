import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { EmptyState, PageHeader } from '@/src/components/ui';
import { getOrders, isAuthenticated } from '@/src/lib/api';
import { formatDate, formatRial } from '@/src/lib/format';

export const metadata: Metadata = { title: 'سفارش‌های من' };

export default async function OrdersPage() {
  if (!(await isAuthenticated())) redirect('/login?next=/orders');
  const orders = await getOrders();
  return <div className="wrap"><PageHeader title="سفارش‌های من" description="وضعیت سفارش‌ها مستقیماً از فروشگاه دریافت می‌شود."/>{orders.length ? <div className="order-list">{orders.map((order) => <Link className="panel order-row" href={`/orders/${order.id}`} key={order.id}><div><strong>سفارش <bdi>#{order.number}</bdi></strong><small>{formatDate(order.created_at)}</small></div><div><span className="status">{order.status}</span><small>{order.payment_status}</small></div><strong><bdi>{formatRial(order.total_rial)}</bdi></strong></Link>)}</div> : <EmptyState title="هنوز سفارشی ندارید" description="سفارش‌های ثبت‌شده شما در این صفحه نمایش داده می‌شوند."/>}</div>;
}
