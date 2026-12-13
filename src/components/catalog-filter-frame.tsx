'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './icons';

export function CatalogFilterFrame({ children, activeCount, resultCount }: {
  children: ReactNode;
  activeCount: number;
  resultCount: number | null;
}) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<'filters' | 'sort'>('filters');
  const drawerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const show = (nextTarget: 'filters' | 'sort', trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setTarget(nextTarget);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    if (!open || !window.matchMedia('(max-width: 760px)').matches) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const drawer = drawerRef.current;
    const selected = target === 'sort' ? drawer?.querySelector<HTMLButtonElement>('#catalog-sort .select-trigger') : null;
    const first = selected || drawer?.querySelector<HTMLButtonElement>('.filter-drawer-close');
    requestAnimationFrame(() => {
      if (selected) selected.scrollIntoView({ block: 'center' });
      first?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) { event.preventDefault(); close(); return; }
      if (event.key !== 'Tab' || !drawer) return;
      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), summary, select:not(:disabled)')).filter((item) => item.getClientRects().length > 0);
      const firstItem = focusable[0];
      const lastItem = focusable[focusable.length - 1];
      if (!firstItem || !lastItem) return;
      if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem.focus(); }
      else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKeyDown); };
  }, [open, target]);

  return <div className="catalog-filter-frame" id="filters">
    <div className="catalog-mobile-toolbar" aria-label="ابزارهای فروشگاه">
      <button type="button" className="catalog-toolbar-button" aria-expanded={open && target === 'filters'} onClick={(event) => show('filters', event.currentTarget)}><Icon name="filter"/><span>فیلترها{activeCount > 0 && <bdi className="filter-count">{activeCount}</bdi>}</span></button>
      <button type="button" className="catalog-toolbar-button" aria-expanded={open && target === 'sort'} onClick={(event) => show('sort', event.currentTarget)}><Icon name="compare"/><span>مرتب‌سازی</span></button>
      <span className="catalog-toolbar-results">{resultCount === null ? 'محصولات فروشگاه' : <><bdi>{resultCount}</bdi> محصول</>}</span>
    </div>
    {open && <button className="catalog-filter-backdrop" type="button" aria-label="بستن فیلترها" onClick={close}/>}
    <aside ref={drawerRef} className="catalog-filter" data-mobile-open={open} role={open ? 'dialog' : undefined} aria-modal={open ? true : undefined} aria-label="فیلتر محصولات">
      <div className="filter-drawer-head"><strong>فیلتر و مرتب‌سازی</strong><button className="filter-drawer-close icon" type="button" aria-label="بستن فیلترها" onClick={close}><Icon name="close"/></button></div>
      {children}
    </aside>
  </div>;
}
