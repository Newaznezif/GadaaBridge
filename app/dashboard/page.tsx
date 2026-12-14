import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, Users, CalendarDays, ShieldCheck, Building2 } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { TranslatedText } from '@/components/translated-text';

export default async function DashboardPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (!configured) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-back">← Gadaa Bridge home</Link><SitePreferencesControls/></div><section className="workspace-panel"><TranslatedText as="span" className="workspace-kicker" text="WORKSPACE SETUP"/><TranslatedText as="h1" text="Connect the platform database."/><TranslatedText as="p" text="The account workspace is ready in the codebase. A dedicated Supabase project and its public URL and publishable key must be configured before member sessions and records can load."/><Link className="btn btn-primary" href="/"><TranslatedText text="Return to website"/> <ArrowUpRight size={16}/></Link></section></div></main>;
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect('/login');
  const userId = typeof data.claims.sub === 'string' ? data.claims.sub : '';
  const { data: profile } = await supabase.from('profiles').select('full_name, role').eq('id', userId).maybeSingle();
  const name = profile?.full_name || (typeof data.claims.email === 'string' ? data.claims.email : 'Member');
  const role = profile?.role || 'participant';

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="workspace-top"><Link href="/" className="workspace-brand"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/> GADAA BRIDGE</Link><div className="workspace-top-actions"><span className="role-chip">{role.replace('_',' ')}</span><SitePreferencesControls/></div></div>
    <div className="workspace-welcome"><TranslatedText as="span" className="workspace-kicker" text="MEMBER WORKSPACE"/><h1><TranslatedText text="Welcome,"/> {name.split(' ')[0]}.</h1><TranslatedText as="p" text="Your Gadaa Bridge workspace brings participation, activities and community learning into one place."/></div>
    <div className="workspace-cards">
      <Link href="/youth" className="workspace-card"><Users/><TranslatedText as="span" text="PARTICIPATION"/><TranslatedText as="h2" text="Youth profile"/><TranslatedText as="p" text="Complete your participant details and review your registration status."/><b><TranslatedText text="Open profile"/> <ArrowUpRight size={15}/></b></Link>
      <Link href="/activities" className="workspace-card"><CalendarDays/><TranslatedText as="span" text="COMMUNITY"/><TranslatedText as="h2" text="Activities"/><TranslatedText as="p" text="Explore activities and community learning opportunities."/><b><TranslatedText text="Explore activities"/> <ArrowUpRight size={15}/></b></Link>
      {['admin','facilitator','finance'].includes(role) && <Link href="/admin" className="workspace-card"><ShieldCheck/><TranslatedText as="span" text="OPERATIONS"/><TranslatedText as="h2" text="Staff workspace"/><TranslatedText as="p" text="Access the operational tools permitted by your assigned role."/><b><TranslatedText text="Open staff tools"/> <ArrowUpRight size={15}/></b></Link>}
      <Link href="/institutions" className="workspace-card"><Building2/><TranslatedText as="span" text="PARTNERSHIPS"/><TranslatedText as="h2" text="Institutions"/><TranslatedText as="p" text="Learn how organizations can work with Gadaa Bridge."/><b><TranslatedText text="Partner with us"/> <ArrowUpRight size={15}/></b></Link>
    </div>
    <TranslatedText as="p" className="workspace-foot" text="Access is controlled by your account role and database permissions."/>
  </div></main>;
}
