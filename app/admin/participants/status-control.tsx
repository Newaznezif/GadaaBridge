'use client';

import {useState} from 'react';

const statuses=['pending','approved','waitlisted','inactive'];

export function ParticipantStatusControl({id,currentStatus}:{id:string;currentStatus:string}) {
  const [status,setStatus]=useState(currentStatus);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  async function save(){
    setBusy(true);setNotice('');setError('');
    try{
      const response=await fetch(`/api/admin/participants/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||'Update failed.');
      setNotice('Saved');
    }catch(cause){setError(cause instanceof Error?cause.message:'Update failed.');}
    finally{setBusy(false);}
  }
  return <div className="status-control"><select aria-label="Registration status" value={status} onChange={e=>{setStatus(e.target.value);setNotice('');}}>{statuses.map(item=><option key={item}>{item}</option>)}</select><button type="button" onClick={save} disabled={busy||status===currentStatus}>{busy?'Saving...':'Save'}</button>{notice&&<small>{notice}</small>}{error&&<small role="alert">{error}</small>}</div>;
}
