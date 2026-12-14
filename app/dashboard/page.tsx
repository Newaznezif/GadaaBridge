import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, Users, CalendarDays, ShieldCheck, Building2 } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default async function DashboardPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (!configured) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-back">← Gadaa Bridge home</Link><SitePreferencesControls/></div><section className="workspace-panel"><span className="workspace-kicker">WORKSPACE SETUP</span><h1>Connect the platform database.</h1><p>The account workspace is ready in the codebase. A dedicated Supabase project and its public URL and publishable key must be configured before member sessions and records can load.</p><Link className="btn btn-primary" href="/">Return to website <ArrowUpRight size={16}/></Link></section></div></main>;
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect('/login');
  const userId = typeof data.claims.sub === 'string' ? data.claims.sub : '';
  const { data: profile } = await supabase.from('profiles').select('full_name, role').eq('id', userId).maybeSingle();
  const name = profile?.full_name || (typeof data.claims.email === 'string' ? data.claims.email : 'Member');
  const role = profile?.role || 'participant';

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="workspace-top"><Link href="/" className="workspace-brand"><span className="brand-mark">G</span> GADAA BRIDGE</Link><div className="workspace-top-actions"><span className="role-chip">{role.replace('_',' ')}</span><SitePreferencesControls/></div></div>
    <div className="workspace-welcome"><span className="workspace-kicker">MEMBER WORKSPACE</span><h1>Welcome, {name.split(' ')[0]}.</h1><p>Your Gadaa Bridge workspace brings participation, activities and community learning into one place.</p></div>
    <div className="workspace-cards">
      <Link href="/youth" className="workspace-card"><Users/><span>PARTICIPATION</span><h2>Youth profile</h2><p>Complete your participant details and review your registration status.</p><b>Open profile <ArrowUpRight size={15}/></b></Link>
      <Link href="/activities" className="workspace-card"><CalendarDays/><span>COMMUNITY</span><h2>Activities</h2><p>Explore published workshops, dialogue sessions and community activities.</p><b>Explore activities <ArrowUpRight size={15}/></b></Link>
      {['admin','facilitator','finance'].includes(role) && <Link href="/admin" className="workspace-card"><ShieldCheck/><span>OPERATIONS</span><h2>Staff workspace</h2><p>Access the operational tools permitted by your assigned role.</p><b>Open staff tools <ArrowUpRight size={15}/></b></Link>}
      <Link href="/institutions" className="workspace-card"><Building2/><span>PARTNERSHIPS</span><h2>Institutions</h2><p>Learn how organizations can work with Gadaa Bridge.</p><b>Partner with us <ArrowUpRight size={15}/></b></Link>
    </div>
    <p className="workspace-foot">Access is controlled by your account role and database permissions.</p>
  </div></main>;
}
