import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArrowUpRight, CheckCircle2, ClipboardList } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { TranslatedText } from '@/components/translated-text';

export default async function YouthPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><TranslatedText as="span" className="workspace-kicker" text="YOUTH PARTICIPATION"/><TranslatedText as="h1" text="Participant registration"/><TranslatedText as="p" text="Participant registration becomes available after the dedicated database is configured."/></section></div></main>;
  }

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
  const { data: participant } = await supabase.from('youth_participants')
    .select('registration_status, age_band, institution_name, district, interests, participation_consent, media_consent, guardian_consent')
    .eq('user_id', userId).maybeSingle();

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/dashboard" className="workspace-back">← Member workspace</Link><SitePreferencesControls/></div>
    <section className="workspace-panel">
      <TranslatedText as="span" className="workspace-kicker" text="YOUTH PARTICIPATION"/><TranslatedText as="h1" text="Your participant profile"/>
      {participant ? <>
        <div className="registration-state"><CheckCircle2/><div><b><TranslatedText text="Registration"/> {participant.registration_status}</b><TranslatedText as="small" text="Your application status is managed by the Gadaa Bridge team."/></div></div>
        <div className="profile-facts"><div><TranslatedText as="small" text="Age band"/><b>{participant.age_band || 'Not provided'}</b></div><div><TranslatedText as="small" text="Institution"/><b>{participant.institution_name || 'Not provided'}</b></div><div><TranslatedText as="small" text="District"/><b>{participant.district || 'Not provided'}</b></div><div><TranslatedText as="small" text="Interests"/><b>{participant.interests?.join(', ') || 'Not provided'}</b></div></div>
        <p className="workspace-note">Participation consent: {participant.participation_consent ? 'Provided' : 'Not provided'} · Media consent: {participant.media_consent ? 'Provided' : 'Not provided'} · Guardian consent: {participant.guardian_consent ? 'Provided' : 'Not required'}</p>
      </> : <>
        <TranslatedText as="p" text="Complete your participant registration to express interest in Gadaa Bridge activities. Participation and media permissions are recorded separately."/>
        <Link href="/youth/register" className="btn btn-primary"><TranslatedText text="Begin registration"/> <ArrowUpRight size={16}/></Link>
      </>}
    </section>
    <div className="workspace-inline"><ClipboardList/><TranslatedText as="p" text="Only information required for participation is requested. Media consent is optional and does not affect eligibility."/></div>
  </div></main>;
}
