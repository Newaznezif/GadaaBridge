import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, CheckCircle2, ClipboardList } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default async function YouthPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><span className="workspace-kicker">YOUTH PARTICIPATION</span><h1>Participant registration</h1><p>Participant registration becomes available after the dedicated database is configured.</p></section></div></main>;
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
  const { data: participant } = await supabase.from('youth_participants')
    .select('registration_status, age_band, institution_name, district, interests, participation_consent, media_consent, guardian_consent')
    .eq('user_id', userId).maybeSingle();

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/dashboard" className="workspace-back">← Member workspace</Link><SitePreferencesControls/></div>
    <section className="workspace-panel">
      <span className="workspace-kicker">YOUTH PARTICIPATION</span><h1>Your participant profile</h1>
      {participant ? <>
        <div className="registration-state"><CheckCircle2/><div><b>Registration {participant.registration_status}</b><small>Your application status is managed by the Gadaa Bridge team.</small></div></div>
        <div className="profile-facts"><div><small>Age band</small><b>{participant.age_band || 'Not provided'}</b></div><div><small>Institution</small><b>{participant.institution_name || 'Not provided'}</b></div><div><small>District</small><b>{participant.district || 'Not provided'}</b></div><div><small>Interests</small><b>{participant.interests?.join(', ') || 'Not provided'}</b></div></div>
        <p className="workspace-note">Participation consent: {participant.participation_consent ? 'Provided' : 'Not provided'} · Media consent: {participant.media_consent ? 'Provided' : 'Not provided'} · Guardian consent: {participant.guardian_consent ? 'Provided' : 'Not required'}</p>
      </> : <>
        <p>Complete your participant registration to express interest in Gadaa Bridge activities. Participation and media permissions are recorded separately.</p>
        <Link href="/youth/register" className="btn btn-primary">Begin registration <ArrowUpRight size={16}/></Link>
      </>}
    </section>
    <div className="workspace-inline"><ClipboardList/><p>Only information required for participation is requested. Media consent is optional and does not affect eligibility.</p></div>
  </div></main>;
}
