import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, ShieldAlert, ClipboardCheck, Users, Wallet } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default async function AdminPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><span className="workspace-kicker">STAFF WORKSPACE</span><h1>Operations console</h1><p>Staff tools become available after the dedicated database is configured and an administrator assigns staff roles.</p></section></div></main>;
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userId).maybeSingle();
  const role = profile?.role || 'participant';
  const permitted = ['admin','facilitator','finance'].includes(role);

  if (!permitted) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><ShieldAlert/><span className="workspace-kicker">ACCESS RESTRICTED</span><h1>Staff permissions required.</h1><p>Your account does not have an operational role. Contact a Gadaa Bridge administrator if you believe this is incorrect.</p></section></div></main>;
  }

  const isFinance = role === 'admin' || role === 'finance';
  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/dashboard" className="workspace-back">← Member workspace</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker">STAFF OPERATIONS · {role.toUpperCase()}</span><h1>Operations console.</h1><p>Role-scoped tools for responsible programme delivery and institutional engagement.</p></div>
    <div className="workspace-cards">
      <Link href="/admin/inquiries" className="workspace-card"><ClipboardCheck/><span>INSTITUTIONAL PIPELINE</span><h2>Service inquiries</h2><p>Review incoming institutional requests and update their status.</p><b>Open inquiries <ArrowUpRight size={15}/></b></Link>
      <Link href="/admin/participants" className="workspace-card"><Users/><span>YOUTH ENGAGEMENT</span><h2>Participants</h2><p>Review registration records and safeguarding consent status.</p><b>Manage participants <ArrowUpRight size={15}/></b></Link>
      {isFinance && <Link href="/admin/finance" className="workspace-card"><Wallet/><span>FINANCE</span><h2>Finance records</h2><p>Manage approved expense and revenue records with restricted access.</p><b>Open finance <ArrowUpRight size={15}/></b></Link>}
    </div>
    <p className="workspace-foot">This workspace displays tools by role. Database row-level security remains the enforcement layer.</p>
  </div></main>;
}
