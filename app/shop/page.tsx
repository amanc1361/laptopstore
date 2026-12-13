import type { Metadata } from 'next';
import { Catalog, type CatalogQuery } from '@/src/components/catalog-filters';
import { getCategories, getCategoryBrands, getCategoryFacets, getProducts, isAuthenticated } from '@/src/lib/api';
import { attributeQuery, queryValue } from '@/src/lib/catalog-query';

export const metadata: Metadata = { title: 'فروشگاه' };

export default async function ShopPage({ searchParams }: { searchParams: Promise<CatalogQuery> }) {
  const query = await searchParams;
  const selectedCategory = queryValue(query.category);
  const selectedBrand = queryValue(query.brand);
  const available = queryValue(query.available) === 'true' ? true : undefined;
  const requestedSort = queryValue(query.sort);
  const sort = ['newest', 'price_asc', 'price_desc', 'name'].includes(requestedSort) ? requestedSort : 'newest';
  const attributes = attributeQuery(query);
  const categories = await getCategories();
  const [result, authenticated, brands, facets] = await Promise.all([
    getProducts({ q: queryValue(query.q), category: selectedCategory, brand: selectedBrand, available, sort, min_price: queryValue(query.min_price), max_price: queryValue(query.max_price), ...attributes, limit: 12, offset: Math.max(0, Number(queryValue(query.offset)) || 0) }),
    isAuthenticated(),
    selectedCategory ? getCategoryBrands(selectedCategory) : Promise.resolve([]),
    selectedCategory ? getCategoryFacets(selectedCategory, selectedBrand, available, attributes) : Promise.resolve([]),
  ]);
  return <Catalog title="فروشگاه" description="محصولات را بر اساس دسته، برند، مدل، قیمت و موجودی پیدا کنید." categories={categories} brands={brands} facets={facets} result={result} query={query} authenticated={authenticated}/>;
}
