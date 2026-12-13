import Link from 'next/link';
import type { Cart, Category, StoreLink, StoreProfile } from '@/src/domain/types';
import { Icon } from './icons';
import { SearchCommand } from './search-command';
import { SelectMark } from './brand-mark';

const defaultMenu: StoreLink[] = [
  { label: 'خانه', href: '/' },
  { label: 'فروشگاه', href: '/shop' },
  { label: 'دسته‌بندی‌ها', href: '/collections' },
];

const defaultFooter: StoreLink[] = [
  { label: 'همه محصولات', href: '/shop' },
  { label: 'سفارش‌های من', href: '/orders' },
  { label: 'حساب کاربری', href: '/account' },
];

function Brand({ profile }: { profile: StoreProfile | null }) {
  const name = (process.env.NEXT_PUBLIC_STORE_NAME || 'select').replace(/^\*+/, '');
  return <Link className="brand select-brand" href="/" aria-label={`${name}، خانه`}><SelectMark/><span><strong>{name}</strong><small>LAPTOP STORE</small></span></Link>;
}

function NavLinks({ links }: { links: StoreLink[] }) {
  return <>{links.map((item) => <Link key={`${item.href}-${item.label}`} href={item.href}>{item.label}</Link>)}</>;
}

export function Header({ profile, cart, categories }: { profile: StoreProfile | null; cart: Cart | null; categories: Category[] }) {
  const links = profile?.menu_links ?? defaultMenu;
  return <header className="site-header"><div className="wrap top"><Brand profile={profile}/><nav className="nav" aria-label="منوی اصلی"><NavLinks links={links}/></nav><div className="tools"><details className="mobile-nav"><summary className="icon" aria-label="باز کردن منو"><Icon name="menu"/></summary><nav aria-label="منوی موبایل"><NavLinks links={links}/></nav></details><Link className="icon" href="/wishlist" aria-label="علاقه‌مندی‌ها"><Icon name="heart"/></Link><Link className="icon" href="/account" aria-label="حساب کاربری"><Icon name="user"/></Link><Link className="icon" href="/cart" aria-label="سبد خرید"><Icon name="bag"/>{Boolean(cart?.item_count) && <span className="count">{cart?.item_count}</span>}</Link></div></div><div className="wrap header-search"><SearchCommand categories={categories}/></div></header>;
}

export function Footer({ profile }: { profile: StoreProfile | null }) {
  const links = profile?.footer_links ?? defaultFooter;
  return <footer className="foot"><div className="wrap footgrid"><div><Brand profile={profile}/>{profile?.seo_description && <p>{profile.seo_description}</p>}{profile?.address && <small>{profile.address}</small>}</div><div><strong>دسترسی سریع</strong><NavLinks links={links}/></div><div><strong>ارتباط با فروشگاه</strong>{profile?.phone && <a href={`tel:${profile.phone}`}><bdi>{profile.phone}</bdi></a>}{profile?.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}{profile?.social_url && <a href={profile.social_url}>شبکه اجتماعی</a>}</div></div></footer>;
}
