'use client';

import Link from 'next/link';
import { ArrowUpRight, Megaphone, GraduationCap, MessagesSquare, Handshake } from 'lucide-react';
import { useSitePreferences } from '@/components/site-preferences';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

const offers=[
  {icon:Megaphone,title:'Digital peace campaigns',description:'Plan youth-centred digital storytelling and communication campaigns around social cohesion and constructive community participation.'},
  {icon:GraduationCap,title:'Workshops and learning',description:'Commission practical sessions on communication, teamwork, leadership and peaceful conflict resolution.'},
  {icon:MessagesSquare,title:'Youth consultation and dialogue',description:'Bring young people into structured consultations, facilitated dialogue and community feedback activities.'}
];

export default function InstitutionsPage() {
  const {t}=useSitePreferences();
  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/" className="workspace-back">← {t('Gadaa Bridge home')}</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker">{t('INSTITUTIONAL PARTNERSHIPS')}</span><h1>{t('Make youth engagement meaningful.')}</h1><p>{t('Gadaa Bridge works with development organizations, schools, universities, businesses and youth-serving institutions to design practical, locally grounded engagement.')}</p></div>
    <div className="workspace-cards">{offers.map((offer,index)=><article className="workspace-card" key={offer.title}><offer.icon/><span>0{index+1} / {t('SERVICE')}</span><h2>{t(offer.title)}</h2><p>{t(offer.description)}</p><b>{t('Explore a partnership')} <ArrowUpRight size={15}/></b></article>)}</div>
    <section className="workspace-panel partner-panel"><Handshake/><h2>{t('Start with a conversation.')}</h2><p>{t('Share your objectives, target group, location and expected timeline. The team can then assess scope, safeguarding needs and an appropriate delivery approach.')}</p><Link href="/#contact" className="btn btn-primary">{t('Discuss a partnership')} <ArrowUpRight size={16}/></Link></section>
  </div></main>;
}
