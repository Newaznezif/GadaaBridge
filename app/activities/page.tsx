import {createClient} from '@/lib/supabase/server';
import {ActivitiesContent} from '@/components/activities-content';

export default async function ActivitiesPage(){
 let activities:{id:string;title:string;description:string|null;activity_type:string;venue:string|null;starts_at:string|null}[]=[];
 const configured=Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
 if(configured){
  try{
   const supabase=await createClient();
   const {data}=await supabase.from('activities').select('id,title,description,activity_type,venue,starts_at').eq('status','published').order('starts_at',{ascending:true}).limit(30);
   activities=data||[];
  }catch{activities=[];}
 }
 return <ActivitiesContent activities={activities} configured={configured}/>;
}
