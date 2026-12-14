import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { ParticipantStatusControl } from './status-control';

export default async function AdminParticipantsPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) redirect('/admin');
  const supabase=await createClient();
  const {data:claims}=await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId=typeof claims.claims.sub==='string'?claims.claims.sub:'';
  const {data:profile}=await supabase.from('profiles').select('role').eq('id',userId).maybeSingle();
  if (!['admin','facilitator'].includes(profile?.role || '')) redirect('/admin');
  const {data:participants,error}=await supabase.from('youth_participants')
    .select('id,user_id,age_band,institution_name,district,registration_status,participation_consent,media_consent,created_at')
    .order('created_at',{ascending:false}).limit(200);
  const ids=(participants || []).map(p=>p.user_id);
  const {data:profiles}=ids.length?await supabase.from('profiles').select('id,full_name').in('id',ids):{data:[]};
  const names=new Map((profiles || []).map(p=>[p.id,p.full_name]));

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/admin" className="workspace-back">← Operations console</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker">YOUTH ENGAGEMENT</span><h1>Participant records.</h1><p>Registration information and consent indicators. Access is limited to authorized programme staff.</p></div>
    {error?<section className="workspace-panel"><h2>Could not load participant records.</h2><p>Check the database schema and staff permissions.</p></section>:!participants?.length?<section className="workspace-panel"><h2>No registrations yet.</h2><p>Participant applications will appear here after registration.</p></section>:<div className="data-table-wrap"><table className="data-table"><thead><tr><th>Participant</th><th>Age group</th><th>Location</th><th>Status</th><th>Consent</th><th>Review</th></tr></thead><tbody>{participants.map(p=><tr key={p.id}><td><b>{names.get(p.user_id) || 'Member'}</b><small>{p.institution_name || 'No institution listed'}</small></td><td>{p.age_band || '—'}</td><td>{p.district || '—'}</td><td><span className="role-chip">{p.registration_status}</span></td><td><small>Participation: {p.participation_consent?'Yes':'No'}</small><small>Media: {p.media_consent?'Yes':'No'}</small></td><td><ParticipantStatusControl id={p.id} currentStatus={p.registration_status}/></td></tr>)}</tbody></table></div>}
  </div></main>;
}
