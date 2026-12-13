import Link from 'next/link';
import type { Category, CategoryBrand, FacetValue, ProductPage } from '@/src/domain/types';
import { ProductGrid } from './products';
import { PageHeader, ServiceNotice } from './ui';

export type CatalogQuery = { q?: string; category?: string; brand?: string; available?: string; sort?: string; min_price?: string; max_price?: string; offset?: string };

export function Catalog({ title, description, categories, brands, facets, result, query, authenticated }: {
  title: string;
  description?: string;
  categories: Category[];
  brands: CategoryBrand[];
  facets: FacetValue[];
  result: ProductPage | null;
  query: CatalogQuery;
  authenticated: boolean;
}) {
  const offset = Number(query.offset || 0);
  const facetGroups = facets.reduce<Record<string, { name: string; unit: string; values: FacetValue[] }>>((groups, facet) => {
    groups[facet.code] ||= { name: facet.name, unit: facet.unit, values: [] };
    groups[facet.code].values.push(facet);
    return groups;
  }, {});
  const previous = Math.max(0, offset - 12);
  const next = offset + 12;
  const pageHref = (value: number) => {
    const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
    params.set('offset', String(value));
    return `?${params}`;
  };
  return <div className="wrap"><div className="catalog-heading"><PageHeader title={title} description={description}/><span className="catalog-index">SELECT / CATALOG</span></div><div className="catalog"><aside className="catalog-filter"><form className="filters" action="/shop" method="get"><div className="filter-title"><div><small>پیدا کردن دقیق‌تر</small><h2>فیلترها</h2></div><span aria-hidden="true">↘</span></div><details open><summary>جست‌وجوی محصول و مدل</summary><label className="search-field"><span className="search-mini-icon">⌕</span><input name="q" defaultValue={query.q} placeholder="نام، مدل یا عبارت موردنظر"/></label></details><details open><summary>دسته‌بندی</summary><label className="field"><select name="category" defaultValue={query.category || ''}><option value="">همه دسته‌ها</option>{categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></label></details>{brands.length > 0 && <details open><summary>برند</summary><div className="filter-options"><label className="filter-option"><input type="radio" name="brand" value="" defaultChecked={!query.brand}/><span>همه برندها</span></label>{brands.map((brand) => <label className="filter-option" key={brand.slug}><input type="radio" name="brand" value={brand.slug} defaultChecked={query.brand === brand.slug}/><span>{brand.name}</span><bdi>{brand.count}</bdi></label>)}</div></details>}<details open><summary>محدوده قیمت</summary><div className="filter-pair"><label className="field"><span>از</span><input inputMode="numeric" name="min_price" defaultValue={query.min_price} placeholder="ریال"/></label><label className="field"><span>تا</span><input inputMode="numeric" name="max_price" defaultValue={query.max_price} placeholder="ریال"/></label></div></details><details open><summary>وضعیت و ترتیب</summary><label className="switch-row"><input type="checkbox" name="available" value="true" defaultChecked={query.available === 'true'}/><span className="switch"/><span>فقط کالاهای موجود</span></label><label className="field"><select name="sort" defaultValue={query.sort || 'newest'}><option value="newest">جدیدترین</option><option value="price_asc">ارزان‌ترین</option><option value="price_desc">گران‌ترین</option><option value="name">نام محصول</option></select></label></details>{Object.values(facetGroups).length > 0 && <details><summary>ویژگی‌های موجود در این دسته</summary><div className="facet-groups">{Object.values(facetGroups).slice(0, 8).map((group) => <div key={group.name}><strong>{group.name}</strong><div className="facet-values">{group.values.slice(0, 6).map((facet) => <span key={`${facet.code}-${facet.value}`}>{facet.value}{facet.unit ? ` ${facet.unit}` : ''}<bdi>{facet.count}</bdi></span>)}</div></div>)}</div></details>}<div className="filter-actions"><button className="btn primary" type="submit">نمایش نتایج</button><Link className="btn" href="/shop">پاک کردن</Link></div></form></aside><section className="catalog-results">{result === null ? <ServiceNotice/> : <><div className="results-meta"><div><small>نتیجه جست‌وجو</small><strong><bdi>{result.meta.total}</bdi> محصول</strong></div><span>{query.brand ? `برند: ${brands.find((item) => item.slug === query.brand)?.name || query.brand}` : 'همه برندها'}</span></div><ProductGrid products={result.data} authenticated={authenticated} emptyTitle="نتیجه‌ای پیدا نشد"/>{result.meta.total > 12 && <nav className="pagination" aria-label="صفحه‌بندی">{offset > 0 && <Link className="btn" href={pageHref(previous)}>صفحه قبل</Link>}{next < result.meta.total && <Link className="btn" href={pageHref(next)}>صفحه بعد</Link>}</nav>}</>}</section></div></div>;
}
