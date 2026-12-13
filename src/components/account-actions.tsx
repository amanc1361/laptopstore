'use client';

import { FormEvent, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { Address, Profile } from '@/src/domain/types';
import { storefrontFetch } from '@/src/lib/client-api';

export function ProfileForm({ profile }: { profile: Profile }) {
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        await storefrontFetch('/me', { method: 'PATCH', body: JSON.stringify({ first_name: data.get('first_name'), last_name: data.get('last_name') }) });
        setMessage('مشخصات ذخیره شد.');
        router.refresh();
      } catch (error) { setMessage(error instanceof Error ? error.message : 'ذخیره مشخصات ممکن نشد.'); }
    });
  };
  return <form className="panel stack" onSubmit={submit}><h2>مشخصات من</h2><label className="field">نام<input name="first_name" defaultValue={profile.first_name} autoComplete="given-name"/></label><label className="field">نام خانوادگی<input name="last_name" defaultValue={profile.last_name} autoComplete="family-name"/></label><label className="field">شماره همراه<input value={profile.phone} disabled dir="ltr"/></label><button className="btn primary" disabled={pending}>{pending ? 'در حال ذخیره…' : 'ذخیره مشخصات'}</button>{message && <p role="status">{message}</p>}</form>;
}

export function AddressManager({ addresses }: { addresses: Address[] }) {
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    startTransition(async () => {
      try {
        await storefrontFetch('/addresses', { method: 'POST', body: JSON.stringify(data) });
        form.reset();
        setMessage('نشانی ذخیره شد.');
        router.refresh();
      } catch (error) { setMessage(error instanceof Error ? error.message : 'ذخیره نشانی ممکن نشد.'); }
    });
  };
  const remove = (id: string) => startTransition(async () => {
    try { await storefrontFetch(`/addresses/${encodeURIComponent(id)}`, { method: 'DELETE' }); router.refresh(); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'حذف نشانی ممکن نشد.'); }
  });
  return <section className="stack"><h2>نشانی‌ها</h2>{addresses.length > 0 && <div className="address-grid">{addresses.map((address) => <article className="panel stack" key={address.id}><div className="summary-row"><strong>{address.title || address.recipient_name}</strong><button className="text-button danger" type="button" disabled={pending} onClick={() => remove(address.id)}>حذف</button></div><p>{address.province}، {address.city}، {address.address}</p><small>کدپستی: <bdi>{address.postal_code}</bdi> · تلفن: <bdi>{address.phone}</bdi></small></article>)}</div>}<form className="panel stack" onSubmit={submit}><h3>افزودن نشانی جدید</h3><div className="form-grid"><label className="field">عنوان<input name="title" placeholder="مثلاً خانه"/></label><label className="field">نام گیرنده<input name="recipient_name" required/></label><label className="field">شماره همراه<input name="phone" dir="ltr" inputMode="tel" required/></label><label className="field">استان<input name="province" required/></label><label className="field">شهر<input name="city" required/></label><label className="field">کدپستی<input name="postal_code" dir="ltr" inputMode="numeric" pattern="[0-9]{10}" required/></label></div><label className="field">نشانی کامل<textarea name="address" minLength={5} required/></label><button className="btn primary" disabled={pending}>{pending ? 'در حال ذخیره…' : 'ذخیره نشانی'}</button>{message && <p role="status">{message}</p>}</form></section>;
}

export function LogoutButton() {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  return <button className="btn danger-button" type="button" disabled={pending} onClick={() => startTransition(async () => { await storefrontFetch('/auth/logout', { method: 'POST' }).catch(() => null); router.replace('/'); router.refresh(); })}>{pending ? 'در حال خروج…' : 'خروج از حساب'}</button>;
}
