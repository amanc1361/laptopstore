import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import './showroom.css';
import './showcase.css';
import './atelier.css';
import { Footer, Header } from '@/src/components/shell';
import { getCart, getCategories, getPalette, getStoreProfile } from '@/src/lib/api';

export const dynamic = 'force-dynamic';
export const viewport = { themeColor: '#22221f' };

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getStoreProfile();
  const storeName = (process.env.NEXT_PUBLIC_STORE_NAME || 'select').replace(/^\*+/, '');
  return {
    title: { default: `${storeName} | فروشگاه انتخاب هوشمند`, template: `%s | ${storeName}` },
    description: profile?.seo_description || 'فروشگاه آنلاین تجهیزات دیجیتال',
  };
}

function paletteStyles(palette: string[] | null): CSSProperties | undefined {
  if (!palette || palette.length < 7) return undefined;
  return {
    '--bg': palette[0],
    '--dark': palette[1],
    '--accent': palette[2],
    '--accent-soft': palette[3],
    '--surface': palette[4],
    '--ink': palette[5],
    '--line': palette[6],
    '--accent-edge': palette[9] || palette[3],
  } as CSSProperties;
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [profile, palette, cart, categories] = await Promise.all([getStoreProfile(), getPalette(), getCart(), getCategories()]);
  return <html lang="fa" dir="rtl"><body style={paletteStyles(palette)}><a className="skip" href="#main">رفتن به محتوا</a><Header profile={profile} cart={cart} categories={categories}/><main id="main" tabIndex={-1}>{children}</main><Footer profile={profile}/></body></html>;
}
