'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Users, MessagesSquare, GraduationCap, Megaphone, Handshake, MapPin, CheckCircle2, ShieldCheck, ChevronDown } from 'lucide-react';

const services = [
  {n:'01',icon:Megaphone,tag:'Campaigns & media',title:'Digital peace campaigns',desc:'Digital storytelling, media campaigns and youth-led messages that strengthen social cohesion and counter harmful narratives.'},
  {n:'02',icon:GraduationCap,tag:'Learning & development',title:'Skills & leadership workshops',desc:'Practical sessions in communication, teamwork, leadership and peaceful conflict resolution for youth groups and institutions.'},
  {n:'03',icon:MessagesSquare,tag:'Dialogue & participation',title:'Youth engagement & dialogue',desc:'Structured consultations, facilitated conversations and community activities that bring institutions and young people together.'}
];
const steps = [
  ['01','Institutions share a challenge','An organization tells us what it needs to achieve and who it needs to engage.'],
  ['02','We design the engagement','Together we shape a campaign, workshop or facilitated youth dialogue.'],
  ['03','Young people take part','Participants contribute ideas, skills and local perspectives in a safe, inclusive setting.'],
  ['04','We measure what changed','Activities, participation, feedback and outcomes are documented and reviewed.']
];

export default function Home() {
  const [menu,setMenu] = useState(false);
  const [sent,setSent] = useState(false);
  const [submitting,setSubmitting] = useState(false);
  const [submitError,setSubmitError] = useState('');
  const [form,setForm] = useState({name:'',email:'',organization:'',interest:'Digital peace campaign',message:''});
  const update = (key:string,value:string) => setForm(old=>({...old,[key]:value}));
  const submit = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/inquiries', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({contactName:form.name,email:form.email,organization:form.organization,interest:form.interest,message:form.message})
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The inquiry could not be submitted.');
      setSent(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'The inquiry could not be submitted.');
    } finally {
      setSubmitting(false);
    }
  };
  return <main>
    <div className="topline"><span>UNITYWORKS DIGITAL</span><span>AMBO · OROMIA · ETHIOPIA</span></div>
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="brand-mark">G</span><span>GADAA<span className="brand-light">BRIDGE</span><small>YOUTH. DIALOGUE. PROGRESS.</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'nav-links open':'nav-links'}>{[['About','#about'],['What we do','#services'],['Activities','/activities'],['Institutions','/institutions']].map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}<a href="/login" onClick={()=>setMenu(false)}>Member login</a><a className="nav-cta" href="#contact" onClick={()=>setMenu(false)}>Work with us <ArrowUpRight size={15}/></a></nav>
    </header>
    <section className="hero" id="home"><div className="hero-pattern"/><div className="wrap hero-inner">
      <div className="hero-copy"><div className="eyebrow"><i/>A BRIDGE BETWEEN INSTITUTIONS & YOUTH</div><h1>Ideas become<br/><em>stronger</em> when<br/>we build together.</h1><p className="hero-lead">We connect institutions with young people to turn dialogue into action, build leadership and create more peaceful, engaged communities.</p><div className="hero-actions"><a className="btn btn-primary" href="#contact">Start a conversation <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover Gadaa Bridge <ArrowRight size={16}/></a></div><div className="hero-note"><b/>Rooted in community. Designed for collaboration.</div></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><span>G</span><small>ONE COMMUNITY<br/>MANY POSSIBILITIES</small></div><div className="float-card card-top"><Users/><div><b>Youth voice</b><small>At the centre</small></div></div><div className="float-card card-bottom"><Handshake/><div><b>Shared progress</b><small>Built together</small></div></div><div className="art-caption">01 <span>CONNECTING PEOPLE TO POSSIBILITY</span></div></div>
    </div><div className="wrap hero-bottom"><span>COMMUNITY-LED</span><i/><span>INCLUSIVE BY DESIGN</span><i/><span>OUTCOMES THAT MATTER</span></div></section>
    <section className="section-pad intro" id="about"><div className="wrap intro-grid"><div><div className="eyebrow dark"><i/>WHY GADAA BRIDGE</div><h2>Good ideas need<br/><em>the right people</em><br/>in the same room.</h2></div><div className="intro-body"><p className="intro-large">Gadaa Bridge is a youth engagement and institutional collaboration initiative by UnityWorks Digital.</p><p>We help development organizations, schools, universities and businesses engage young people through meaningful dialogue, practical learning and community-focused campaigns.</p><p>Our starting point is Ambo, Oromia. Our ambition is to create a model of collaboration that can grow through trusted local partnerships.</p><a className="under-link" href="#approach">See how we work <ArrowUpRight size={15}/></a></div></div></section>
    <section className="section-pad services" id="services"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><i/>OUR SERVICES</div><h2>From conversation<br/>to <em>community action.</em></h2></div><p>Three practical ways to help institutions listen, collaborate and deliver meaningful youth engagement.</p></div><div className="service-grid">{services.map(s=><article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / 03</span><s.icon/></div><div className="service-content"><span className="service-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p><a className="circle-arrow" href="#contact" aria-label={'Enquire about '+s.title}><ArrowUpRight/></a></div></article>)}</div></div></section>
    <section className="section-pad approach" id="approach"><div className="wrap"><div className="eyebrow dark"><i/>HOW WE WORK</div><div className="approach-heading"><h2>Collaboration is<br/>a <em>process,</em> not a slogan.</h2><p>We bring structure to participation, so every engagement has a purpose, a clear process and learning that can be carried forward.</p></div><div className="steps">{steps.map(s=><div className="step" key={s[0]}><span className="step-number">{s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p></div><ArrowUpRight className="step-arrow"/></div>)}</div></div></section>
    <section className="section-pad impact" id="impact"><div className="wrap impact-grid"><div className="impact-copy"><div className="eyebrow dark"><i/>MEASURING WHAT MATTERS</div><h2>Progress should<br/>be <em>visible.</em></h2><p>Credible youth engagement is measured by participation, quality of dialogue, skills gained and the strength of partnerships—not just the number of events held.</p><div className="principles"><span><CheckCircle2/>Clear activity records</span><span><CheckCircle2/>Participant feedback</span><span><CheckCircle2/>Responsible storytelling</span></div></div><div className="impact-panel"><div className="panel-label">OUR INITIAL MILESTONES <span>PROPOSED TARGETS</span></div>{[['10','Institutional conversations','Understand needs and validate demand'],['03','Paid assignments or documented interest','Test service-market fit'],['20','Peace messages reviewed','Apply a responsible content review process'],['~100','Youth participants','Across initial engagement activities']].map(m=><div className="milestone" key={m[0]}><strong>{m[0]}</strong><div><b>{m[1]}</b><small>{m[2]}</small></div></div>)}<p className="target-note">These are proposed initial targets, not achieved results.</p></div></div></section>
    <section className="section-pad contact" id="contact"><div className="wrap contact-grid"><div className="contact-copy"><div className="eyebrow"><i/>LET'S BUILD SOMETHING USEFUL</div><h2>Have a challenge<br/>worth <em>solving together?</em></h2><p>Tell us what your institution or community is working on. We’ll use your note to shape a practical first conversation.</p><div className="contact-detail"><MapPin/>Ambo, Oromia, Ethiopia</div><div className="contact-detail"><Handshake/>UnityWorks Digital · Gadaa Bridge</div></div><div className="contact-form-wrap">{sent?<div className="form-success"><CheckCircle2/><h3>Inquiry reviewed.</h3><p>Your inquiry has been received. The project team can now review your request and follow up using the contact details you provided.</p><button className="btn btn-outline" onClick={()=>setSent(false)}>Back to form</button></div>:<form className="contact-form" onSubmit={submit}><div className="form-heading"><span>START A CONVERSATION</span><span>01 — 05</span></div><label>Your name<input required value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Full name"/></label><div className="form-row"><label>Email address<input required type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@organization.org"/></label><label>Organization<input value={form.organization} onChange={e=>update('organization',e.target.value)} placeholder="Organization name"/></label></div><label>What are you interested in?<span className="select-wrap"><select value={form.interest} onChange={e=>update('interest',e.target.value)}><option>Digital peace campaign</option><option>Leadership and communication workshop</option><option>Youth engagement and dialogue</option><option>Partnership discussion</option><option>Other</option></select><ChevronDown/></span></label><label>Tell us a little about it<textarea rows={3} value={form.message} onChange={e=>update('message',e.target.value)} placeholder="What are you hoping to achieve?"/></label><button className="btn btn-primary submit-btn" disabled={submitting}>{submitting ? "Submitting..." : "Send inquiry"} <ArrowUpRight/></button>{submitError && <p className="form-error" role="alert">{submitError}</p>}<p className="privacy-note"><ShieldCheck/>Your details are used only to respond to this inquiry. Do not include sensitive personal information.</p></form>}</div></div></section>
    <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">G</span><span>GADAA<span className="brand-light">BRIDGE</span><small>YOUTH. DIALOGUE. PROGRESS.</small></span></a><p>Connecting people.<br/>Strengthening communities.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="/activities">Activities</a><a href="/institutions">Institutions</a><a href="/login">Member login</a><a href="/privacy">Privacy</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} UnityWorks Digital · Gadaa Bridge</span><span>Made for meaningful participation.</span></div></footer>
  </main>;
}
