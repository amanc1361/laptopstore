'use client';

import { useMemo, useState } from 'react';

type FilterOption = { id: string; label: string; value: string; count?: number };

export function FilterOptionGroup({
  label,
  name,
  options,
  selected,
  selection = 'multiple',
  allLabel,
}: {
  label: string;
  name: string;
  options: FilterOption[];
  selected: string[];
  selection?: 'single' | 'multiple';
  allLabel?: string;
}) {
  const [search, setSearch] = useState('');
  const visibleOptions = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('fa');
    return term ? options.filter((option) => option.label.toLocaleLowerCase('fa').includes(term)) : options;
  }, [options, search]);
  const type = selection === 'single' ? 'radio' : 'checkbox';

  return <div className="filter-option-group">
    {options.length > 5 && <label className="filter-search">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
      <span className="sr-only">جست‌وجوی {label}</span>
      <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`جست‌وجوی ${label}…`} autoComplete="off"/>
      {search && <button type="button" onClick={() => setSearch('')} aria-label={`پاک کردن جست‌وجوی ${label}`}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>
      </button>}
    </label>}
    <div className="filter-options">
      {allLabel && <label className="filter-option">
        <input type={type} name={name} value="" defaultChecked={selected.length === 0}/>
        <span className="filter-control" aria-hidden="true"/>
        <span>{allLabel}</span>
      </label>}
      {visibleOptions.map((option) => <label className="filter-option" key={option.id}>
        <input type={type} name={name} value={option.value} defaultChecked={selected.includes(option.value)}/>
        <span className="filter-control" aria-hidden="true"/>
        <span>{option.label}</span>
        {option.count !== undefined && <bdi>{option.count}</bdi>}
      </label>)}
      {visibleOptions.length === 0 && <p className="filter-no-result">گزینه‌ای پیدا نشد.</p>}
    </div>
  </div>;
}
