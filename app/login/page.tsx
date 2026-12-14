'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { useSitePreferences } from '@/components/site-preferences';

export default function LoginPage() {
  const router = useRouter();
  const { t } = useSitePreferences();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error')) setError(t('The sign-in link could not be verified. Request a new confirmation email and try again.'));
  }, []);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');

    try {
      // Temporary frontend preview: bypass authentication until the production backend is connected.
      if (mode === 'signin') {
        const next = new URLSearchParams(window.location.search).get('next');
        const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
        router.push(safeNext);
        router.refresh();
        return;
      }
      const supabase = createClient();
      if (mode === 'signup') {
        if (password.length < 8) throw new Error(t('Use a password with at least 8 characters.'));
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: window.location.origin + '/auth/callback',
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.push('/dashboard');
          router.refresh();
        } else {
          setMessage(t('Account created. Check your email for the confirmation link before signing in.'));
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        const next = new URLSearchParams(window.location.search).get('next');
        const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
        router.push(safeNext);
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t('Authentication could not be completed.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-top"><Link href="/" className="auth-back"><ArrowLeft size={15}/> {t('Back to Gadaa Bridge')}</Link><div className="auth-top-right"><span>UNITYWORKS DIGITAL</span><SitePreferencesControls/></div></div>
      <section className="auth-card">
        <Link href="/" className="auth-brand" aria-label="Gadaa Bridge home"><img className="brand-logo auth-brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA<span className="brand-light">BRIDGE</span><small>YOUTH. DIALOGUE. PROGRESS.</small></span></Link>
        <div className="eyebrow dark"><i/>{mode === 'signin' ? t('MEMBER ACCESS') : t('JOIN THE COMMUNITY')}</div>
        <h1>{mode === 'signin' ? t('Welcome back.') : t('Create your account.')}</h1>
        <p className="auth-intro">{mode === 'signin' ? t('Sign in to access your Gadaa Bridge workspace.') : t('Create a participant account to begin your registration.')}</p>
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'signup' && <label>{t('Full name')}<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder={t('Your full name')}/></label>}
          <label>{t('Email address')}<input required={mode === 'signup'} type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
          <label>{t('Password')}<input required={mode === 'signup'} type="password" minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={t('At least 8 characters')}/></label>
          <button className="btn btn-primary auth-submit" disabled={busy}>{busy ? t('Please wait...') : mode === 'signin' ? t('Sign in') : t('Create account')} <ArrowUpRight size={16}/></button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="auth-message" role="status">{message}</p>}
        <div className="demo-access admin-access"><div><strong>{t('Administrator access')}</strong><span>{t('Sign in with an authorized staff account to manage Gadaa Bridge.')}</span></div><Link href="/admin" className="demo-access-link">{t('Open admin workspace')} <ArrowUpRight size={15}/></Link></div>
        <p className="auth-switch">{mode === 'signin' ? t('New to Gadaa Bridge?') : t('Already registered?')} <button type="button" onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setError('');setMessage('');}}>{mode === 'signin' ? t('Create an account') : t('Sign in')}</button></p>
        <p className="auth-privacy"><ShieldCheck size={14}/> {t('Your account role is assigned by the platform. New accounts cannot grant themselves staff access.')}</p>
      </section>
      <p className="auth-footer">{t('Gadaa Bridge · Ambo, Oromia, Ethiopia')}</p>
    </main>
  );
}
