'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { CatalogSuggestion, Category } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';
import { Icon } from './icons';
import { SelectField } from './select-field';

export function SearchCommand({ categories }: { categories: Category[] }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<CatalogSuggestion[]>([]);
  const [focused, setFocused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const updateQuery = (value: string) => {
    setQuery(value);
    if (timer.current) clearTimeout(timer.current);
    if (value.trim().length < 2) { setSuggestions([]); return; }
    timer.current = setTimeout(async () => {
      const result = await storefrontFetch<{ data: CatalogSuggestion[] }>(`/catalog/suggestions?q=${encodeURIComponent(value.trim())}`).catch(() => null);
      setSuggestions(result?.data || []);
    }, 220);
  };

  return <div className="search-command" onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <form action="/shop" method="get">
      <button type="submit" className="search-submit" aria-label="جست‌وجو"><Icon name="search"/></button>
      <label className="search-query" htmlFor="global-search"><span>جست‌وجو</span><input id="global-search" name="q" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="محصول، برند یا مدل…" autoComplete="off"/></label>
      <span className="search-divider"/>
      <div className="search-category"><SelectField className="header-select" name="category" label="دسته‌بندی" options={[{ value: '', label: 'همه دسته‌ها' }, ...categories.map((category) => ({ value: category.slug, label: category.name }))]}/></div>
    </form>
    {focused && suggestions.length > 0 && <div className="search-suggestions">{suggestions.map((item) => <Link key={item.slug} href={`/product/${item.slug}`}><span><strong>{item.name}</strong>{item.model && <small><bdi>{item.model}</bdi></small>}</span><Icon name="arrow"/></Link>)}<Link className="search-all" href={`/shop?q=${encodeURIComponent(query)}`}>مشاهده همه نتایج</Link></div>}
  </div>;
}
