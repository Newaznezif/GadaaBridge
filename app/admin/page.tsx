import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, Building2, CalendarDays,
  CheckCircle2, ChevronDown, CircleDollarSign, ClipboardList, Download, FileBarChart,
  Handshake, LayoutDashboard, LifeBuoy, Menu, MoreHorizontal, Plus, Search, Settings2,
  ShieldAlert, ShieldCheck, Sparkles, Users, Wallet, X
} from 'lucide-react';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

const bars = [38,54,46,68,58,77,63,88,72,94,81,100];
const activity = [
  { initials: 'TA', name: 'Tadesse Abebe', action: 'Completed youth registration', area: 'Youth programme', time: '12 min ago', tone: 'green' },
  { initials: 'HB', name: 'Hana Bekele', action: 'Submitted an institutional inquiry', area: 'Partnerships', time: '38 min ago', tone: 'gold' },
  { initials: 'MK', name: 'Mekdes Kassa', action: 'Updated activity attendance', area: 'Programmes', time: '1 hr ago', tone: 'blue' },
  { initials: 'DA', name: 'Dawit Alemu', action: 'Uploaded a programme report', area: 'Monitoring & evaluation', time: '2 hrs ago', tone: 'purple' },
];
const programs = [
  { name: 'Youth Leadership & Civic Engagement', category: 'LEADERSHIP', enrolled: 184, capacity: 240, status: 'In progress', color: 'green' },
  { name: 'Digital Skills & Innovation', category: 'DIGITAL INCLUSION', enrolled: 126, capacity: 160, status: 'In progress', color: 'gold' },
  { name: 'Community Dialogue Forums', category: 'SOCIAL COHESION', enrolled: 92, capacity: 120, status: 'Planning', color: 'blue' },
];

function Metric({ label, value, delta, icon: Icon, tone }: { label:string; value:string; delta:string; icon:any; tone:string }) {
  return <article className="erp-metric"><div className="erp-metric-top"><span>{label}</span><i className={tone}><Icon size={18}/></i></div><strong>{value}</strong><div className="erp-metric-foot"><span className="erp-positive"><ArrowUpRight size={13}/>{delta}</span><span>vs. previous period</span></div></article>;
}

export default async function AdminPage() {
  let role = 'preview';
  let userName = 'Administrator';
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (configured) {
    const supabase = await createClient();
    const { data: claims } = await supabase.auth.getClaims();
    if (!claims?.claims) redirect('/login');
    const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
    const { data: profile } = await supabase.from('profiles').select('role,full_name').eq('id', userId).maybeSingle();
    role = profile?.role || 'participant';
    userName = profile?.full_name || (typeof claims.claims.email === 'string' ? claims.claims.email : 'Staff member');
    if (!['admin','facilitator','finance'].includes(role)) {
      return <main className="workspace-page"><div className="workspace-shell"><div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/>GADAA BRIDGE</Link><Link href="/dashboard" className="workspace-back">← Workspace</Link><SitePreferencesControls/></div><section className="workspace-panel"><ShieldAlert/><span className="workspace-kicker">ACCESS RESTRICTED</span><h1>Staff permissions required.</h1><p>Your account does not have an operational role. Contact a Gadaa Bridge administrator if you believe this is incorrect.</p></section></div></main>;
    }
  }

  return <main className="erp-page">
    <aside className="erp-sidebar">
      <Link href="/" className="erp-brand"><img src="/icon.svg" alt="Gadaa Bridge"/><span>GADAA<span>BRIDGE</span><small>MANAGEMENT PLATFORM</small></span></Link>
      <div className="erp-workspace-label">WORKSPACE <ChevronDown size={13}/></div>
      <div className="erp-org"><div className="erp-org-mark">GB</div><div><b>Gadaa Bridge</b><small>Programme operations</small></div><MoreHorizontal size={16}/></div>
      <nav className="erp-nav">
        <small className="erp-nav-label">OVERVIEW</small>
        <a className="active" href="#overview"><LayoutDashboard size={17}/> Dashboard</a>
        <a href="#programmes"><BookOpen size={17}/> Programmes <span>3</span></a>
        <small className="erp-nav-label">PEOPLE & PARTNERS</small>
        <a href="#participants"><Users size={17}/> Participants <span>402</span></a>
        <a href="#partnerships"><Handshake size={17}/> Institutions</a>
        <a href="#activities"><CalendarDays size={17}/> Activities</a>
        <small className="erp-nav-label">OPERATIONS</small>
        <a href="#finance"><Wallet size={17}/> Finance</a>
        <a href="#reports"><FileBarChart size={17}/> Reports & insights</a>
        <a href="#tasks"><ClipboardList size={17}/> Tasks <span className="erp-nav-count">4</span></a>
      </nav>
      <div className="erp-sidebar-bottom">
        <a href="#support"><LifeBuoy size={17}/> Help & support</a>
        <a href="#settings"><Settings2 size={17}/> Workspace settings</a>
        <div className="erp-user"><div className="erp-avatar">AD</div><div><b>{userName}</b><small>{role === 'preview' ? 'Preview administrator' : role}</small></div><MoreHorizontal size={16}/></div>
      </div>
    </aside>

    <section className="erp-main" id="overview">
      <header className="erp-topbar">
        <div className="erp-breadcrumb"><span>Workspace</span><b>/</b><strong>Overview</strong></div>
        <div className="erp-top-actions"><label className="erp-search"><Search size={15}/><input placeholder="Search anything..."/><kbd>⌘ K</kbd></label><SitePreferencesControls/><button className="erp-icon-button" aria-label="Notifications"><Bell size={17}/><i/></button><div className="erp-avatar">AD</div></div>
      </header>

      <div className="erp-content">
        <div className="erp-preview-banner"><Sparkles size={15}/><span><b>Preview environment</b> — figures and activity below are illustrative sample data, not live records.</span><span className="erp-preview-tag">DEMO DATA</span></div>
        <div className="erp-heading-row"><div><div className="erp-eyebrow">MONDAY, 14 DECEMBER 2026 <span>·</span> PROGRAMME OVERVIEW</div><h1>Good afternoon, {userName.split(' ')[0]} <span>✦</span></h1><p>Here’s what’s happening across your programmes and community today.</p></div><div className="erp-heading-actions"><button className="erp-button erp-button-light"><Download size={15}/> Export overview</button><a className="erp-button erp-button-primary" href="#programmes"><Plus size={16}/> New programme</a></div></div>

        <div className="erp-metrics">
          <Metric label="Total participants" value="402" delta="12.8%" icon={Users} tone="mint"/>
          <Metric label="Active programmes" value="08" delta="2 new" icon={BookOpen} tone="lavender"/>
          <Metric label="Partner institutions" value="24" delta="8.4%" icon={Building2} tone="sand"/>
          <Metric label="Activities delivered" value="36" delta="16.2%" icon={Activity} tone="sky"/>
        </div>

        <div className="erp-dashboard-grid">
          <section className="erp-panel erp-performance">
            <div className="erp-panel-heading"><div><h2>Programme engagement</h2><p>Participant engagement over the last 12 months</p></div><button className="erp-select">This year <ChevronDown size={13}/></button></div>
            <div className="erp-chart-summary"><strong>1,284</strong><span className="erp-positive"><ArrowUpRight size={13}/> 18.6%</span><small>total engagements</small></div>
            <div className="erp-chart"><div className="erp-y-labels"><span>1,000</span><span>750</span><span>500</span><span>250</span><span>0</span></div><div className="erp-chart-area"><div className="erp-gridlines"><i/><i/><i/><i/><i/></div><div className="erp-bars">{bars.map((v,i)=><div className="erp-bar-column" key={i}><i style={{height:v+'%'}}/><small>{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</small></div>)}</div></div></div>
          </section>
          <section className="erp-panel erp-distribution">
            <div className="erp-panel-heading"><div><h2>Participant distribution</h2><p>By programme focus area</p></div><button className="erp-more" aria-label="More options"><MoreHorizontal size={18}/></button></div>
            <div className="erp-donut-wrap"><div className="erp-donut"><div><b>402</b><small>Participants</small></div></div></div>
            <div className="erp-legend"><span><i className="legend-green"/>Leadership & civic engagement <b>46%</b></span><span><i className="legend-gold"/>Digital skills <b>31%</b></span><span><i className="legend-blue"/>Community dialogue <b>23%</b></span></div>
          </section>
        </div>

        <div className="erp-section-heading" id="programmes"><div><h2>Programme portfolio</h2><p>Monitor delivery, enrolment and implementation progress.</p></div><a href="#all-programmes">View all programmes <ArrowUpRight size={14}/></a></div>
        <section className="erp-programme-grid">{programs.map(p=><article className="erp-programme-card" key={p.name}><div className="erp-programme-top"><span className={'erp-programme-icon '+p.color}><BookOpen size={17}/></span><span className="erp-status">{p.status}</span></div><small>{p.category}</small><h3>{p.name}</h3><div className="erp-progress-meta"><span>Participant enrolment</span><b>{p.enrolled} / {p.capacity}</b></div><div className="erp-progress"><i style={{width:(p.enrolled/p.capacity*100)+'%'}}/></div><div className="erp-programme-bottom"><span>{Math.round(p.enrolled/p.capacity*100)}% capacity</span><a href="#participants">View details <ArrowUpRight size={13}/></a></div></article>)}</section>

        <div className="erp-lower-grid">
          <section className="erp-panel erp-activity-panel" id="activities"><div className="erp-panel-heading"><div><h2>Recent activity</h2><p>Latest updates across the platform</p></div><a href="#all-activity">View all <ArrowUpRight size={13}/></a></div><div className="erp-activity-list">{activity.map((item,i)=><div className="erp-activity-row" key={i}><div className={'erp-activity-avatar '+item.tone}>{item.initials}</div><div className="erp-activity-copy"><b>{item.name}</b><p>{item.action}</p><small>{item.area}</small></div><time>{item.time}</time></div>)}</div></section>
          <section className="erp-panel erp-attention" id="tasks"><div className="erp-panel-heading"><div><h2>Needs attention</h2><p>Items for your team to review</p></div><span className="erp-attention-count">4</span></div><a href="#inquiries"><span className="erp-task-icon amber"><ClipboardList size={16}/></span><span><b>Institutional inquiries</b><small>3 requests awaiting review</small></span><ArrowUpRight size={14}/></a><a href="#participants"><span className="erp-task-icon blue"><Users size={16}/></span><span><b>Participant applications</b><small>12 registrations to review</small></span><ArrowUpRight size={14}/></a><a href="#finance"><span className="erp-task-icon green"><CircleDollarSign size={16}/></span><span><b>Finance reconciliation</b><small>2 items need confirmation</small></span><ArrowUpRight size={14}/></a><a href="#reports"><span className="erp-task-icon purple"><FileBarChart size={16}/></span><span><b>Monthly programme report</b><small>Due in 3 days</small></span><ArrowUpRight size={14}/></a></section>
        </div>

        <div className="erp-section-heading" id="participants"><div><h2>People & partnerships</h2><p>Quick access to the core relationship records.</p></div></div>
        <div className="erp-shortcuts"><Link href="/admin/participants"><Users size={18}/><span><b>Participant directory</b><small>Profiles, registration and consent</small></span><ArrowUpRight size={15}/></Link><Link href="/admin/inquiries"><Handshake size={18}/><span><b>Institutional inquiries</b><small>Partner requests and follow-up</small></span><ArrowUpRight size={15}/></Link><a href="#activities"><CalendarDays size={18}/><span><b>Activity calendar</b><small>Programme events and delivery</small></span><ArrowUpRight size={15}/></a><Link href="/admin/finance"><Wallet size={18}/><span><b>Finance workspace</b><small>Revenue and expenditure overview</small></span><ArrowUpRight size={15}/></Link></div>

        <footer className="erp-footer"><span>Gadaa Bridge Management Platform</span><span>Workspace preview · Backend connection pending</span><a href="#overview">Back to top ↑</a></footer>
      </div>
    </section>
  </main>;
}
