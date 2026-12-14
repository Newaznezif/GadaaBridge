'use client';

import { useState } from 'react';

const statuses=['new','reviewing','quoted','accepted','declined','completed'];

export function InquiryStatusControl({id,currentStatus}:{id:string;currentStatus:string}) {
  const [status,setStatus]=useState(currentStatus);
  const [saved,setSaved]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');

  async function save() {
    setBusy(true);setError('');setSaved(false);
    try {
      const response=await fetch(`/api/admin/inquiries/${id}`,{
        method:'PATCH',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({status})
      });
      const result=await response.json();
      if(!response.ok) throw new Error(result.error || 'Status update failed.');
      setSaved(true);
    } catch(cause) {
      setError(cause instanceof Error?cause.message:'Status update failed.');
    } finally { setBusy(false); }
  }

  return <div className="status-control"><select aria-label="Inquiry status" value={status} onChange={e=>{setStatus(e.target.value);setSaved(false);}}>{statuses.map(item=><option key={item}>{item}</option>)}</select><button type="button" onClick={save} disabled={busy || status===currentStatus}>{busy?'Saving...':'Save'}</button>{saved&&<small>Saved</small>}{error&&<small role="alert">{error}</small>}</div>;
}
