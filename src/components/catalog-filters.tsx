import Link from 'next/link';
import type { Category, CategoryBrand, FacetValue, ProductPage } from '@/src/domain/types';
import { catalogSearchParams, queryValue, queryValues, type CatalogQuery } from '@/src/lib/catalog-query';
import { FilterOptionGroup } from './filter-option-group';
import { CatalogFilterFrame } from './catalog-filter-frame';
import { SelectField } from './select-field';
import { ProductGrid } from './products';
import { PageHeader, ServiceNotice } from './ui';

export type { CatalogQuery } from '@/src/lib/catalog-query';

type FacetGroup = { code: string; name: string; unit: string; values: FacetValue[] };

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
  const offset = Number(queryValue(query.offset) || 0);
  const selectedCategory = queryValue(query.category);
  const selectedBrand = queryValue(query.brand);
  const selectedSort = queryValue(query.sort) || 'newest';
  const facetGroups = facets.reduce<Record<string, FacetGroup>>((groups, facet) => {
    groups[facet.code] ||= { code: facet.code, name: facet.name, unit: facet.unit, values: [] };
    groups[facet.code].values.push(facet);
    return groups;
  }, {});
  const groups = Object.values(facetGroups);
  const activeChips: { key: string; label: string; value?: string }[] = [];
  if (queryValue(query.q)) activeChips.push({ key: 'q', label: `جست‌وجو: ${queryValue(query.q)}` });
  if (selectedCategory) activeChips.push({ key: 'category', label: categories.find((item) => item.slug === selectedCategory)?.name || selectedCategory });
  if (selectedBrand) activeChips.push({ key: 'brand', label: brands.find((item) => item.slug === selectedBrand)?.name || selectedBrand });
  if (queryValue(query.min_price) || queryValue(query.max_price)) activeChips.push({ key: 'price', label: 'بازه قیمت' });
  if (queryValue(query.available) === 'true') activeChips.push({ key: 'available', label: 'فقط کالاهای موجود' });
  for (const group of groups) {
    for (const value of queryValues(query[`attr.${group.code}`])) activeChips.push({ key: `attr.${group.code}`, value, label: `${group.name}: ${value}${group.unit ? ` ${group.unit}` : ''}` });
  }
  const activeCount = activeChips.length;
  const previous = Math.max(0, offset - 12);
  const next = offset + 12;
  const pageHref = (value: number) => {
    const params = catalogSearchParams(query);
    params.set('offset', String(value));
    return `?${params}`;
  };
  const removeHref = (key: string, value?: string) => {
    const params = catalogSearchParams(query);
    params.delete('offset');
    if (key === 'price') { params.delete('min_price'); params.delete('max_price'); }
    else if (value) {
      const remaining = params.getAll(key).filter((item) => item !== value);
      params.delete(key);
      remaining.forEach((item) => params.append(key, item));
    } else params.delete(key);
    const next = params.toString();
    return next ? `/shop?${next}` : '/shop';
  };

  return <div className="wrap">
    <div className="catalog-heading"><PageHeader title={title} description={description}/><span className="catalog-index">SELECT / CATALOG</span></div>
    <div className="catalog">
      <CatalogFilterFrame activeCount={activeCount} resultCount={result?.meta.total ?? null}>
        <form className="filters" action="/shop" method="get">
          <div className="filter-title">
            <div><h2>فیلترها</h2><small>{activeCount ? `${activeCount} فیلتر فعال` : 'انتخاب دقیق‌تر'}</small></div>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
          </div>

          <details open>
            <summary>جست‌وجوی محصول و مدل</summary>
            <label className="search-field"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><span className="sr-only">نام یا مدل محصول</span><input name="q" defaultValue={queryValue(query.q)} placeholder="نام، مدل یا عبارت موردنظر"/></label>
          </details>

          <details open>
            <summary>دسته‌بندی</summary>
            <SelectField className="catalog-select" name="category" label="دسته‌بندی محصول" defaultValue={selectedCategory} options={[{ value: '', label: 'همه دسته‌ها' }, ...categories.map((item) => ({ value: item.slug, label: item.name }))]}/>
          </details>

          <details open>
            <summary>محدوده قیمت</summary>
            <div className="filter-pair">
              <label className="field"><span>کمترین قیمت</span><input inputMode="numeric" name="min_price" defaultValue={queryValue(query.min_price)} placeholder="ریال"/></label>
              <label className="field"><span>بیشترین قیمت</span><input inputMode="numeric" name="max_price" defaultValue={queryValue(query.max_price)} placeholder="ریال"/></label>
            </div>
          </details>

          {brands.length > 0 && <details open>
            <summary>برند</summary>
            <FilterOptionGroup label="برند" name="brand" selection="single" allLabel="همه برندها" selected={selectedBrand ? [selectedBrand] : []} options={brands.map((brand) => ({ id: brand.slug, label: brand.name, value: brand.slug, count: brand.count }))}/>
          </details>}

          <details id="catalog-sort" open>
            <summary>وضعیت و ترتیب</summary>
            <label className="switch-row"><input type="checkbox" name="available" value="true" defaultChecked={queryValue(query.available) === 'true'}/><span className="switch"/><span>فقط کالاهای موجود</span></label>
            <SelectField className="catalog-select" name="sort" label="ترتیب نمایش" defaultValue={selectedSort} options={[{ value: 'newest', label: 'جدیدترین' }, { value: 'price_asc', label: 'ارزان‌ترین' }, { value: 'price_desc', label: 'گران‌ترین' }, { value: 'name', label: 'نام محصول' }]}/>
          </details>

          {groups.map((group, index) => {
            const name = `attr.${group.code}`;
            const selected = queryValues(query[name]);
            return <details className="facet-section" key={group.code} open={selected.length > 0 || index < 3}>
              <summary><span>{group.name}</span>{selected.length > 0 && <bdi>{selected.length}</bdi>}</summary>
              <FilterOptionGroup label={group.name} name={name} selected={selected} options={group.values.map((facet) => ({ id: `${facet.code}-${facet.value}`, label: `${facet.value}${facet.unit ? ` ${facet.unit}` : ''}`, value: facet.value, count: facet.count }))}/>
            </details>;
          })}

          {selectedCategory && groups.length === 0 && <p className="filter-guidance">برای این دسته هنوز فیلتر تخصصی در دسترس نیست.</p>}
          {!selectedCategory && <p className="filter-guidance">برای دیدن فیلترهای تخصصی مانند پردازنده، رم و نمایشگر، ابتدا یک دسته‌بندی انتخاب کنید.</p>}

          <div className="filter-actions"><button className="btn primary" type="submit">اعمال فیلترها</button><Link className="btn" href="/shop">پاک کردن</Link></div>
        </form>
      </CatalogFilterFrame>

      <section className="catalog-results">
        {activeChips.length > 0 && <div className="active-filters" aria-label="فیلترهای فعال">{activeChips.map((chip) => <Link className="active-filter-chip" key={`${chip.key}-${chip.value || ''}`} href={removeHref(chip.key, chip.value)} aria-label={`حذف ${chip.label}`}><span>{chip.label}</span><span aria-hidden="true">×</span></Link>)}</div>}
        {result === null ? <ServiceNotice/> : <>
          <div className="results-meta"><div><small>نتیجه جست‌وجو</small><strong><bdi>{result.meta.total}</bdi> محصول</strong></div><span>{activeCount ? `${activeCount} فیلتر فعال` : 'همه محصولات'}</span></div>
          <ProductGrid products={result.data} authenticated={authenticated} emptyTitle="نتیجه‌ای پیدا نشد" emptyDescription="فیلترها را تغییر دهید یا جست‌وجوی تازه‌ای انجام دهید."/>
          {result.meta.total > 12 && <nav className="pagination" aria-label="صفحه‌بندی">{offset > 0 && <Link className="btn" href={pageHref(previous)}>صفحه قبل</Link>}{next < result.meta.total && <Link className="btn" href={pageHref(next)}>صفحه بعد</Link>}</nav>}
        </>}
      </section>
    </div>
  </div>;
}
