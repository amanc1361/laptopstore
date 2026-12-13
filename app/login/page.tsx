import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/src/components/login-form';
import { SelectMark } from '@/src/components/brand-mark';
import { isAuthenticated } from '@/src/lib/api';

export const metadata: Metadata = { title: 'ورود' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith('/') && !next.startsWith('//') ? next : '/account';
  if (await isAuthenticated()) redirect(nextPath);
  return <div className="wrap auth-page"><section className="auth-experience"><div className="auth-visual" aria-hidden="true"><div className="auth-visual-copy"><h1>انتخاب کن.<br/>مقایسه کن.<br/>مطمئن بخر.</h1><p>جست‌وجوی دقیق لپ‌تاپ، سبد همگام و پیگیری سفارش در یک حساب.</p></div><div className="auth-ticket"><span>LAPTOP</span><strong>SELECT</strong><small>PERSONAL SHOPPING</small></div></div><div className="auth-panel"><div className="auth-panel-head"><SelectMark/><div><small>خوش آمدید به</small><strong>select</strong></div></div><LoginForm nextPath={nextPath}/></div></section></div>;
}
