'use client';

import { FormEvent, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { storefrontFetch } from '@/src/lib/client-api';
import { Icon } from './icons';

type OtpResponse = { ok: boolean; expires_in: number; resend_after: number; development_code?: string };

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [developmentCode, setDevelopmentCode] = useState('');
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const submitPhone = (event: FormEvent) => {
    event.preventDefault();
    startTransition(async () => {
      setMessage('');
      try {
        const result = await storefrontFetch<OtpResponse>('/auth/otp/request', { method: 'POST', body: JSON.stringify({ phone }) });
        setDevelopmentCode(result?.development_code || '');
        setStep('code');
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'ارسال کد ممکن نشد.');
      }
    });
  };

  const submitCode = (event: FormEvent) => {
    event.preventDefault();
    startTransition(async () => {
      setMessage('');
      try {
        await storefrontFetch('/auth/otp/verify', { method: 'POST', body: JSON.stringify({ phone, code }) });
        router.replace(nextPath);
        router.refresh();
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'تأیید کد ممکن نشد.');
      }
    });
  };

  if (step === 'phone') return <form className="stack auth-form" onSubmit={submitPhone}><div className="auth-kicker"><span>ورود / ثبت‌نام</span><bdi>01</bdi></div><h1>ادامه با شماره همراه</h1><p>برای ورود امن و همگام‌سازی سبد خرید، کد یک‌بارمصرف دریافت کنید.</p><label className="auth-input"><span>شماره همراه</span><div><i aria-hidden="true"><Icon name="phone"/></i><input name="phone" type="tel" dir="ltr" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="09xxxxxxxxx" required/></div></label><button className="btn primary auth-submit" type="submit" disabled={pending}><span>{pending ? 'در حال ارسال…' : 'دریافت کد ورود'}</span><b aria-hidden="true">←</b></button><small className="auth-legal">با ادامه، شرایط استفاده و حریم خصوصی فروشگاه را می‌پذیرید.</small>{message && <p className="error-text" role="alert">{message}</p>}</form>;

  return <form className="stack auth-form" onSubmit={submitCode}><div className="auth-kicker"><span>تأیید هویت</span><bdi>02</bdi></div><h1>کد را وارد کنید</h1><p>کد شش‌رقمی ارسال‌شده به <bdi>{phone}</bdi> را وارد کنید.</p>{developmentCode && <div className="dev-code"><strong>کد محیط توسعه</strong><bdi>{developmentCode}</bdi><small>این کد فقط از پاسخ محیط محلی آمده و در نسخه تولید وجود ندارد.</small></div>}<label className="auth-input"><span>کد ورود</span><div><i aria-hidden="true"><Icon name="lock"/></i><input name="code" type="text" dir="ltr" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value)} required/></div></label><button className="btn primary auth-submit" type="submit" disabled={pending}><span>{pending ? 'در حال بررسی…' : 'ورود به حساب'}</span><b aria-hidden="true">←</b></button><button className="text-button" type="button" onClick={() => { setStep('phone'); setCode(''); setMessage(''); }}>ویرایش شماره</button>{message && <p className="error-text" role="alert">{message}</p>}</form>;
}
