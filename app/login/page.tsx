'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default function LoginPage() {
  const router = useRouter();
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error')) setError('The sign-in link could not be verified. Request a new confirmation email and try again.');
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
      const supabase = createClient();
      if (mode === 'signup') {
        if (password.length < 8) throw new Error('Use a password with at least 8 characters.');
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
          setMessage('Account created. Check your email for the confirmation link before signing in.');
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
      setError(cause instanceof Error ? cause.message : 'Authentication could not be completed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-top"><Link href="/" className="auth-back"><ArrowLeft size={15}/> Back to Gadaa Bridge</Link><div className="auth-top-right"><span>UNITYWORKS DIGITAL</span><SitePreferencesControls/></div></div>
      <section className="auth-card">
        <div className="auth-brand"><span className="brand-mark">G</span><span>GADAA<span className="brand-light">BRIDGE</span><small>YOUTH. DIALOGUE. PROGRESS.</small></span></div>
        <div className="eyebrow dark"><i/>{mode === 'signin' ? 'MEMBER ACCESS' : 'JOIN THE COMMUNITY'}</div>
        <h1>{mode === 'signin' ? 'Welcome back.' : 'Create your account.'}</h1>
        <p className="auth-intro">{mode === 'signin' ? 'Sign in to access your Gadaa Bridge workspace.' : 'Create a participant account to begin your registration.'}</p>
        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'signup' && <label>Full name<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name"/></label>}
          <label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
          <label>Password<input required type="password" minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
          <button className="btn btn-primary auth-submit" disabled={busy}>{busy ? 'Please wait...' : mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowUpRight size={16}/></button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-switch">{mode === 'signin' ? 'New to Gadaa Bridge?' : 'Already registered?'} <button type="button" onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setError('');setMessage('');}}>{mode === 'signin' ? 'Create an account' : 'Sign in'}</button></p>
        <p className="auth-privacy"><ShieldCheck size={14}/> Your account role is assigned by the platform. New accounts cannot grant themselves staff access.</p>
      </section>
      <p className="auth-footer">Gadaa Bridge · Ambo, Oromia, Ethiopia</p>
    </main>
  );
}
