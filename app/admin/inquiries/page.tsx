import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SitePreferencesControls } from '@/components/site-preferences-controls';
import { InquiryStatusControl } from './status-control';

export default async function AdminInquiriesPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) redirect('/admin');
  const supabase=await createClient();
  const {data:claims}=await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId=typeof claims.claims.sub==='string'?claims.claims.sub:'';
  const {data:profile}=await supabase.from('profiles').select('role').eq('id',userId).maybeSingle();
  if (!['admin','facilitator'].includes(profile?.role || '')) redirect('/admin');
  const {data:inquiries,error}=await supabase.from('service_requests')
    .select('id,contact_name,contact_email,organization_name,service_type,message,status,created_at')
    .order('created_at',{ascending:false}).limit(100);

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/admin" className="workspace-back">← Operations console</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker">INSTITUTIONAL PIPELINE</span><h1>Service inquiries.</h1><p>Incoming requests from the public website. Status updates are managed by authorized staff.</p></div>
    {error?<section className="workspace-panel"><h2>Could not load inquiries.</h2><p>Check the database schema and staff permissions.</p></section>:!inquiries?.length?<section className="workspace-panel"><h2>No inquiries yet.</h2><p>New institutional requests will appear here after submission.</p></section>:<div className="data-table-wrap"><table className="data-table"><thead><tr><th>Contact</th><th>Organization</th><th>Service</th><th>Status</th><th>Received</th><th>Update</th></tr></thead><tbody>{inquiries.map(item=><tr key={item.id}><td><b>{item.contact_name}</b><small>{item.contact_email}</small></td><td>{item.organization_name || '—'}</td><td>{item.service_type}</td><td><span className="role-chip">{item.status}</span></td><td>{new Date(item.created_at).toLocaleDateString('en-ET')}</td><td><InquiryStatusControl id={item.id} currentStatus={item.status}/></td></tr>)}</tbody></table></div>}
  </div></main>;
}
