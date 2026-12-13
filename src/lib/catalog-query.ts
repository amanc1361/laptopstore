export type QueryValue = string | string[] | undefined;

export type CatalogQuery = Record<string, QueryValue> & {
  q?: QueryValue;
  category?: QueryValue;
  brand?: QueryValue;
  available?: QueryValue;
  sort?: QueryValue;
  min_price?: QueryValue;
  max_price?: QueryValue;
  offset?: QueryValue;
};

export function queryValue(value: QueryValue) {
  return Array.isArray(value) ? value[0] || '' : value || '';
}

export function queryValues(value: QueryValue) {
  return (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean);
}

export function attributeQuery(query: CatalogQuery) {
  return Object.fromEntries(
    Object.entries(query)
      .filter(([key]) => /^attr\.[a-zA-Z0-9_-]{1,64}$/.test(key))
      .slice(0, 16)
      .map(([key, value]) => [key, queryValues(value).slice(0, 24)]),
  ) as Record<string, string[]>;
}

export function catalogSearchParams(query: CatalogQuery) {
  const params = new URLSearchParams();
  for (const [key, rawValue] of Object.entries(query)) {
    for (const value of queryValues(rawValue)) params.append(key, value);
  }
  return params;
}
