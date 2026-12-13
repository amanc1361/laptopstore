'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from './icons';

const storageKey = 'select.compare-products';
const maxProducts = 4;

function savedSlugs(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === 'string').slice(0, maxProducts) : [];
  } catch { return []; }
}

export function CompareSelectionSync({ slugs, restore }: { slugs: string[]; restore: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (restore) {
      const saved = savedSlugs();
      if (saved.length) router.replace(`/compare?products=${saved.map(encodeURIComponent).join(',')}`);
      return;
    }
    try { localStorage.setItem(storageKey, JSON.stringify(slugs.slice(0, maxProducts))); } catch { /* URL comparison still works without storage. */ }
  }, [restore, router, slugs]);
  return null;
}

export function CompareButton({ slug, name, compact = false }: { slug: string; name: string; compact?: boolean }) {
  const [message, setMessage] = useState('');
  const router = useRouter();

  const compare = () => {
    const selected = savedSlugs();
    if (!selected.includes(slug) && selected.length >= maxProducts) {
      setMessage('برای افزودن این مدل، ابتدا یکی از چهار محصول مقایسه را حذف کنید.');
      return;
    }
    const next = selected.includes(slug) ? selected : [...selected, slug];
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Keep the comparison in the URL. */ }
    router.push(`/compare?products=${next.map(encodeURIComponent).join(',')}`);
  };

  return <>
    <button type="button" className={compact ? 'card-compare icon' : 'btn compare-add'} aria-label={`مقایسه ${name}`} title={`مقایسه ${name}`} onClick={compare}><Icon name="compare"/>{!compact && <span>مقایسه این مدل</span>}</button>
    {message && <span className="compare-feedback" role="status">{message} <Link href="/compare">مشاهده مقایسه</Link></span>}
  </>;
}
