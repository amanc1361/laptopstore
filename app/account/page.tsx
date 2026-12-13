import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AddressManager, LogoutButton, ProfileForm } from '@/src/components/account-actions';
import { PageHeader } from '@/src/components/ui';
import { getAddresses, getProfile } from '@/src/lib/api';

export const metadata: Metadata = { title: 'حساب کاربری' };

export default async function AccountPage() {
  const [profile, addresses] = await Promise.all([getProfile(), getAddresses()]);
  if (!profile) redirect('/login?next=/account');
  return <div className="wrap"><PageHeader title="حساب کاربری" description={`خوش آمدید ${profile.first_name || ''}`}/><div className="account-layout"><aside className="panel account-nav"><Link className="btn" href="/orders">سفارش‌های من</Link><Link className="btn" href="/wishlist">علاقه‌مندی‌ها</Link><LogoutButton/></aside><div className="stack"><ProfileForm profile={profile}/><AddressManager addresses={addresses}/></div></div></div>;
}
