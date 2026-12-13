import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Catalog, type CatalogQuery } from '@/src/components/catalog-filters';
import { getCategories, getCategoryBrands, getCategoryFacets, getProducts, isAuthenticated } from '@/src/lib/api';
import { attributeQuery, queryValue } from '@/src/lib/catalog-query';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<CatalogQuery> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = (await getCategories()).find((item) => item.slug === slug);
  return { title: category?.seo?.title || category?.name || 'دسته‌بندی', description: category?.seo?.description || category?.description };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const [{ slug }, query, categories, authenticated] = await Promise.all([params, searchParams, getCategories(), isAuthenticated()]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const selectedBrand = queryValue(query.brand);
  const available = queryValue(query.available) === 'true' ? true : undefined;
  const requestedSort = queryValue(query.sort);
  const sort = ['newest', 'price_asc', 'price_desc', 'name'].includes(requestedSort) ? requestedSort : 'newest';
  const attributes = attributeQuery(query);
  const [result, brands, facets] = await Promise.all([
    getProducts({ category: slug, q: queryValue(query.q), brand: selectedBrand, available, sort, min_price: queryValue(query.min_price), max_price: queryValue(query.max_price), ...attributes, limit: 12, offset: Math.max(0, Number(queryValue(query.offset)) || 0) }),
    getCategoryBrands(slug),
    getCategoryFacets(slug, selectedBrand, available, attributes),
  ]);
  return <Catalog title={category.name} description={category.description} categories={categories} brands={brands} facets={facets} result={result} query={{ ...query, category: slug }} authenticated={authenticated}/>;
}
