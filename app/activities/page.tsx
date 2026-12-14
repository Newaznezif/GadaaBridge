import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { CalendarDays, MapPin } from 'lucide-react';

export default async function ActivitiesPage() {
  let activities: {id:string;title:string;description:string|null;activity_type:string;venue:string|null;starts_at:string|null}[] = [];
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (configured) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.from('activities')
        .select('id,title,description,activity_type,venue,starts_at')
        .eq('status','published').order('starts_at',{ascending:true}).limit(30);
      activities = data || [];
    } catch {
      activities = [];
    }
  }

  return <main className="workspace-page"><div className="workspace-shell">
    <Link href="/" className="workspace-back">← Gadaa Bridge home</Link>
    <div className="workspace-welcome"><span className="workspace-kicker">COMMUNITY CALENDAR</span><h1>Activities & opportunities.</h1><p>Published workshops, dialogue sessions and community activities hosted through Gadaa Bridge.</p></div>
    {!configured ? <section className="workspace-panel"><h2>Activities will appear here.</h2><p>The platform calendar is waiting for its dedicated database connection.</p></section> : activities.length === 0 ? <section className="workspace-panel"><h2>No activities published yet.</h2><p>New activities will appear here after the Gadaa Bridge team publishes them.</p></section> : <div className="activity-list">{activities.map(activity=><article className="activity-card" key={activity.id}><span className="workspace-kicker">{activity.activity_type}</span><h2>{activity.title}</h2><p>{activity.description || 'More information will be shared by the programme team.'}</p><div className="activity-meta">{activity.starts_at && <span><CalendarDays size={14}/>{new Date(activity.starts_at).toLocaleString('en-ET',{dateStyle:'medium',timeStyle:'short'})}</span>}{activity.venue && <span><MapPin size={14}/>{activity.venue}</span>}</div></article>)}</div>}
  </div></main>;
}
