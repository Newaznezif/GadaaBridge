import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, ShieldAlert, ClipboardCheck, Users, Wallet } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { TranslatedText } from '@/components/translated-text';

export default async function AdminPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><TranslatedText as="span" className="workspace-kicker" text="STAFF WORKSPACE"/><TranslatedText as="h1" text="Operations console"/><TranslatedText as="p" text="Staff tools become available after the dedicated database is configured and an administrator assigns staff roles."/></section></div></main>;
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userId).maybeSingle();
  const role = profile?.role || 'participant';
  const permitted = ['admin','facilitator','finance'].includes(role);

  if (!permitted) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><ShieldAlert/><TranslatedText as="span" className="workspace-kicker" text="ACCESS RESTRICTED"/><TranslatedText as="h1" text="Staff permissions required."/><TranslatedText as="p" text="Your account does not have an operational role. Contact a Gadaa Bridge administrator if you believe this is incorrect."/></section></div></main>;
  }

  const isFinance = role === 'admin' || role === 'finance';
  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/dashboard" className="workspace-back">← Member workspace</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker"><TranslatedText text="STAFF OPERATIONS"/> · {role.toUpperCase()}</span><TranslatedText as="h1" text="Operations console"/><TranslatedText as="p" text="Role-scoped tools for responsible programme delivery and institutional engagement."/></div>
    <div className="workspace-cards">
      <Link href="/admin/inquiries" className="workspace-card"><ClipboardCheck/><TranslatedText as="span" text="INSTITUTIONAL PIPELINE"/><TranslatedText as="h2" text="Service inquiries"/><TranslatedText as="p" text="Review incoming institutional requests and update their status."/><b><TranslatedText text="Open inquiries"/> <ArrowUpRight size={15}/></b></Link>
      <Link href="/admin/participants" className="workspace-card"><Users/><TranslatedText as="span" text="YOUTH ENGAGEMENT"/><TranslatedText as="h2" text="Participants"/><TranslatedText as="p" text="Review registration records and safeguarding consent status."/><b><TranslatedText text="Manage participants"/> <ArrowUpRight size={15}/></b></Link>
      {isFinance && <Link href="/admin/finance" className="workspace-card"><Wallet/><TranslatedText as="span" text="FINANCE"/><TranslatedText as="h2" text="Finance records"/><TranslatedText as="p" text="Manage approved expense and revenue records with restricted access."/><b><TranslatedText text="Open finance"/> <ArrowUpRight size={15}/></b></Link>}
    </div>
    <TranslatedText as="p" className="workspace-foot" text="This workspace displays tools by role. Database row-level security remains the enforcement layer."/>
  </div></main>;
}
