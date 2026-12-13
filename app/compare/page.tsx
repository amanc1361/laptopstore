import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareSelectionSync } from '@/src/components/compare-button';
import { EmptyState, Money, PageHeader } from '@/src/components/ui';
import { getProduct } from '@/src/lib/api';
import { mediaUrl, moneyAmount } from '@/src/lib/format';

export const metadata: Metadata = { title: 'مقایسه محصولات' };

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ products?: string }> }) {
  const { products } = await searchParams;
  const slugs = [...new Set((products || '').split(',').map((item) => item.trim()).filter(Boolean))].slice(0, 4);
  const resolved = (await Promise.all(slugs.map(getProduct))).filter((item) => item !== null);
  const specs = [...new Set(resolved.flatMap((product) => product.specifications.map((spec) => spec.name)))];
  const hrefFor = (items: string[]) => items.length ? `/compare?products=${items.map(encodeURIComponent).join(',')}` : '/compare?products=';
  return <div className="wrap">
    <CompareSelectionSync slugs={slugs} restore={products === undefined}/>
    <PageHeader title="مقایسه محصولات" description="ویژگی‌ها و قیمت حداکثر چهار مدل را کنار هم بررسی کنید."/>
    {resolved.length ? <>
      <div className="compare-actions"><Link className="btn primary" href="/shop">افزودن مدل دیگر</Link><Link className="btn" href="/compare?products=">پاک کردن مقایسه</Link></div>
      <div className="compare panel"><table><thead><tr><th>ویژگی</th>{resolved.map((product) => <th key={product.id}>{product.image && <img src={mediaUrl(product.image)} alt=""/>}<Link href={`/product/${product.slug}`}>{product.name}</Link><Money value={moneyAmount(product.price)}/><Link className="compare-remove" href={hrefFor(slugs.filter((slug) => slug !== product.slug))} aria-label={`حذف ${product.name} از مقایسه`}>حذف از مقایسه</Link></th>)}</tr></thead><tbody><tr><th>مدل</th>{resolved.map((product) => <td key={product.id}>{product.model || '—'}</td>)}</tr><tr><th>وضعیت</th>{resolved.map((product) => <td key={product.id}>{product.available ? 'موجود' : 'ناموجود'}</td>)}</tr>{specs.map((name) => <tr key={name}><th>{name}</th>{resolved.map((product) => <td key={product.id}>{product.specifications.find((spec) => spec.name === name)?.value || '—'}</td>)}</tr>)}</tbody></table></div>
    </> : <EmptyState title={slugs.length ? 'مدل‌های انتخاب‌شده در دسترس نیستند' : 'محصولی برای مقایسه انتخاب نشده است'} description="از فروشگاه یک مدل را برای مقایسه انتخاب کنید؛ سپس می‌توانید مدل‌های دیگر را به آن اضافه کنید."/>}
  </div>;
}
