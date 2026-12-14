'use client';

import Link from 'next/link';
import {CalendarDays,MapPin} from 'lucide-react';
import {useSitePreferences} from '@/components/site-preferences';
import {SitePreferencesControls} from '@/components/site-preferences-controls';

type Activity={id:string;title:string;description:string|null;activity_type:string;venue:string|null;starts_at:string|null};
export function ActivitiesContent({activities,configured}:{activities:Activity[];configured:boolean}){
 const {t}=useSitePreferences();
 return <main className="workspace-page"><div className="workspace-shell">
  <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/" className="workspace-back">← {t('Gadaa Bridge home')}</Link><SitePreferencesControls/></div>
  <div className="workspace-welcome"><span className="workspace-kicker">{t('COMMUNITY CALENDAR')}</span><h1>{t('Activities & opportunities.')}</h1><p>{t('Published workshops, dialogue sessions and community activities hosted through Gadaa Bridge.')}</p></div>
  {!configured?<section className="workspace-panel"><h2>{t('Activities will appear here.')}</h2><p>{t('The platform calendar is waiting for its dedicated database connection.')}</p></section>:activities.length===0?<section className="workspace-panel"><h2>{t('No activities published yet.')}</h2><p>{t('New activities will appear here after the Gadaa Bridge team publishes them.')}</p></section>:<div className="activity-list">{activities.map(activity=><article className="activity-card" key={activity.id}><span className="workspace-kicker">{activity.activity_type}</span><h2>{activity.title}</h2><p>{activity.description||t('More information will be shared by the programme team.')}</p><div className="activity-meta">{activity.starts_at&&<span><CalendarDays size={14}/>{new Date(activity.starts_at).toLocaleString('en-ET',{dateStyle:'medium',timeStyle:'short'})}</span>}{activity.venue&&<span><MapPin size={14}/>{activity.venue}</span>}</div></article>)}</div>}
 </div></main>;
}
