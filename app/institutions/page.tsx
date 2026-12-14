import Link from 'next/link';
import { ArrowUpRight, Megaphone, GraduationCap, MessagesSquare, Handshake } from 'lucide-react';

const offers=[
  {icon:Megaphone,title:'Digital peace campaigns',description:'Plan youth-centred digital storytelling and communication campaigns around social cohesion and constructive community participation.'},
  {icon:GraduationCap,title:'Workshops and learning',description:'Commission practical sessions on communication, teamwork, leadership and peaceful conflict resolution.'},
  {icon:MessagesSquare,title:'Youth consultation and dialogue',description:'Bring young people into structured consultations, facilitated dialogue and community feedback activities.'}
];

export default function InstitutionsPage() {
  return <main className="workspace-page"><div className="workspace-shell">
    <Link href="/" className="workspace-back">← Gadaa Bridge home</Link>
    <div className="workspace-welcome"><span className="workspace-kicker">INSTITUTIONAL PARTNERSHIPS</span><h1>Make youth engagement meaningful.</h1><p>Gadaa Bridge works with development organizations, schools, universities, businesses and youth-serving institutions to design practical, locally grounded engagement.</p></div>
    <div className="workspace-cards">{offers.map((offer,index)=><article className="workspace-card" key={offer.title}><offer.icon/><span>0{index+1} / SERVICE</span><h2>{offer.title}</h2><p>{offer.description}</p><b>Explore a partnership <ArrowUpRight size={15}/></b></article>)}</div>
    <section className="workspace-panel partner-panel"><Handshake/><h2>Start with a conversation.</h2><p>Share your objectives, target group, location and expected timeline. The team can then assess scope, safeguarding needs and an appropriate delivery approach.</p><Link href="/#contact" className="btn btn-primary">Discuss a partnership <ArrowUpRight size={16}/></Link></section>
  </div></main>;
}
