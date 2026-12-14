'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { createClient } from '@/lib/supabase/client';
import { useSitePreferences } from '@/components/site-preferences';

const interestOptions = ['Leadership','Communication','Digital skills','Peacebuilding','Community campaigns','Volunteering'];

export default function YouthRegistrationPage() {
  const router = useRouter();
  const { t } = useSitePreferences();
  const [ageBand,setAgeBand] = useState('');
  const [institution,setInstitution] = useState('');
  const [district,setDistrict] = useState('');
  const [interests,setInterests] = useState<string[]>([]);
  const [participationConsent,setParticipationConsent] = useState(false);
  const [mediaConsent,setMediaConsent] = useState(false);
  const [guardianConsent,setGuardianConsent] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [previewSubmitted,setPreviewSubmitted] = useState(false);
  const backendConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  function toggleInterest(value:string) {
    setInterests(current => current.includes(value) ? current.filter(item=>item!==value) : [...current,value]);
  }

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (!participationConsent) throw new Error(t('Participation consent is required to submit this registration.'));
      if (ageBand === 'Under 18' && !guardianConsent) throw new Error(t('Parent or guardian consent is required for participants under 18.'));
      if (!backendConfigured) {
        setPreviewSubmitted(true);
        return;
      }
      const supabase=createClient();
      const {data:{user},error:userError}=await supabase.auth.getUser();
      if (userError || !user) throw new Error(t('Your session has expired. Sign in again.'));
      const {error:insertError}=await supabase.from('youth_participants').insert({
        user_id:user.id,
        age_band:ageBand,
        institution_name:institution.trim() || null,
        district:district.trim() || null,
        interests,
        participation_consent:participationConsent,
        media_consent:mediaConsent,
        guardian_consent:ageBand === 'Under 18' ? guardianConsent : false,
        registration_status:'pending'
      });
      if (insertError) {
        if (insertError.code === '23505') throw new Error(t('A participant registration already exists for this account.'));
        throw new Error(t('Your registration could not be saved. Confirm the database setup and try again.'));
      }
      router.push('/youth');
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t('Registration could not be completed.'));
    } finally {
      setBusy(false);
    }
  }

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/youth" className="workspace-back"><ArrowLeft size={14}/> {t('Back to participant profile')}</Link><SitePreferencesControls/></div>
    <section className="workspace-panel registration-panel">
      {!backendConfigured && <div className="preview-notice"><strong>Preview mode</strong><span>You can explore and complete this sample registration form. Submissions are not stored because the platform database is not connected yet.</span></div>}
      {previewSubmitted ? <div className="registration-success">
        <div className="registration-success-icon"><ShieldCheck size={28}/></div>
        <span className="workspace-kicker">{t('REGISTRATION PREVIEW COMPLETE')}</span>
        <h1>{t('Your registration preview is complete.')}</h1>
        <p>{t('Thank you for exploring the Gadaa Bridge participant registration experience. No personal information has been saved or sent.')}</p>
        <div className="registration-preview-summary"><b>{t('Your selections')}</b><span>{t('Age group')}: {ageBand}</span>{institution && <span>{t('Institution')}: {institution}</span>}{district && <span>{t('District or town')}: {district}</span>}<span>{t('Interests')}: {interests.length ? interests.join(', ') : t('None selected')}</span><span>{t('Media consent')}: {mediaConsent ? t('Granted') : t('Not granted')}</span></div>
        <button type="button" className="btn btn-primary submit-btn" onClick={()=>setPreviewSubmitted(false)}>{t('Edit registration')}</button>
        <Link className="btn btn-secondary submit-btn" href="/youth">{t('Return to youth participation')} <ArrowUpRight size={16}/></Link>
      </div> : <>
      <span className="workspace-kicker">{t('YOUTH PARTICIPATION · REGISTRATION')}</span>
      <h1>{t('Tell us how you want to take part.')}</h1>
      <p>{t('Share only the details needed to assess participation and plan accessible activities. You can change optional media permission separately from participation.')}</p>
      <form className="registration-form" onSubmit={submit}>
        <label>{t('Age group')}<select required value={ageBand} onChange={e=>setAgeBand(e.target.value)}><option value="">{t('Select age group')}</option><option value="Under 18">{t('Under 18')}</option><option value="18–24">18–24</option><option value="25–30">25–30</option><option value="31+">31+</option></select></label>
        <div className="form-row"><label>{t('School, university or organization (optional)')}<input value={institution} onChange={e=>setInstitution(e.target.value)} maxLength={180} placeholder={t('Institution name')}/></label><label>{t('District or town (optional)')}<input value={district} onChange={e=>setDistrict(e.target.value)} maxLength={120} placeholder={t('Where you are based')}/></label></div>
        <fieldset><legend>{t('Areas you are interested in')}</legend><div className="interest-options">{interestOptions.map(item=><label key={item} className="interest-option"><input type="checkbox" checked={interests.includes(item)} onChange={()=>toggleInterest(item)}/>{t(item)}</label>)}</div></fieldset>
        {ageBand === 'Under 18' && <label className="consent-row"><input type="checkbox" checked={guardianConsent} onChange={e=>setGuardianConsent(e.target.checked)}/> {t('I confirm that parent or legal guardian permission has been obtained for this registration.')}</label>}
        <label className="consent-row"><input type="checkbox" checked={participationConsent} onChange={e=>setParticipationConsent(e.target.checked)}/> {t('I agree that Gadaa Bridge may use the information above to assess my registration and contact me about relevant activities.')} <b>{t('Required')}</b></label>
        <label className="consent-row"><input type="checkbox" checked={mediaConsent} onChange={e=>setMediaConsent(e.target.checked)}/> {t('I separately agree to be considered for photographs, recordings or stories used in Gadaa Bridge communications. This is optional and can be withdrawn.')}</label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary submit-btn" disabled={busy}>{busy?t('Submitting...'):t('Submit registration')} <ArrowUpRight size={16}/></button>
        <p className="privacy-note"><ShieldCheck size={14}/> {t('Registration is subject to review. Media consent is optional and does not affect participation eligibility.')}</p>
      </form>
      </>}
    </section>
  </div></main>;
}
