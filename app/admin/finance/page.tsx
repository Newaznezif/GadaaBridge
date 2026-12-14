import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { SitePreferencesControls } from '@/components/site-preferences-controls';

export default async function FinancePage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) redirect('/admin');
  const supabase=await createClient();
  const {data:claims}=await supabase.auth.getClaims();
  if (!claims?.claims) redirect('/login');
  const userId=typeof claims.claims.sub==='string'?claims.claims.sub:'';
  const {data:profile}=await supabase.from('profiles').select('role').eq('id',userId).maybeSingle();
  if (!['admin','finance'].includes(profile?.role || '')) redirect('/admin');
  const [expenseResult,revenueResult]=await Promise.all([
    supabase.from('expenses').select('id,category,description,amount,currency,expense_date').order('expense_date',{ascending:false}).limit(100),
    supabase.from('revenues').select('id,description,amount,currency,payment_status,received_on').order('received_on',{ascending:false}).limit(100)
  ]);
  const expenses=expenseResult.data || [];
  const revenues=revenueResult.data || [];
  const totalsByCurrency=(rows:{amount:number|string;currency:string}[])=>rows.reduce((totals,item)=>{totals[item.currency]=(totals[item.currency]||0)+Number(item.amount);return totals;},{} as Record<string,number>);
  const expenseTotals=totalsByCurrency(expenses);
  const revenueTotals=totalsByCurrency(revenues.filter(item=>item.payment_status==='received'));

  return <main className="workspace-page"><div className="workspace-shell">
    <div className="subpage-top"><Link href="/" className="workspace-brand workspace-brand-sub" aria-label="Gadaa Bridge home"><img className="brand-logo" src="/icon.svg" alt="Gadaa Bridge logo"/><span>GADAA BRIDGE</span></Link><Link href="/admin" className="workspace-back">← Operations console</Link><SitePreferencesControls/></div>
    <div className="workspace-welcome"><span className="workspace-kicker">FINANCIAL OVERSIGHT</span><h1>Finance records.</h1><p>Restricted financial records for authorized finance and admin roles. Amounts below show the latest 100 records.</p></div>
    <div className="finance-summary"><div><small>Recorded expenses · latest 100</small>{Object.entries(expenseTotals).length?Object.entries(expenseTotals).map(([currency,amount])=><b key={currency}>{amount.toLocaleString('en-ET',{maximumFractionDigits:2})} {currency}</b>):<b>0</b>}</div><div><small>Received revenue · latest 100</small>{Object.entries(revenueTotals).length?Object.entries(revenueTotals).map(([currency,amount])=><b key={currency}>{amount.toLocaleString('en-ET',{maximumFractionDigits:2})} {currency}</b>):<b>0</b>}</div></div>
    <section className="workspace-panel"><h2>Recent expenses</h2>{expenseResult.error?<p>Expense records could not be loaded.</p>:!expenses.length?<p>No expenses recorded.</p>:<div className="data-table-wrap"><table className="data-table"><thead><tr><th>Category</th><th>Description</th><th>Amount</th><th>Date</th></tr></thead><tbody>{expenses.map(item=><tr key={item.id}><td>{item.category}</td><td>{item.description}</td><td>{Number(item.amount).toLocaleString('en-ET')} {item.currency}</td><td>{item.expense_date}</td></tr>)}</tbody></table></div>}</section>
    <section className="workspace-panel"><h2>Recent revenue</h2>{revenueResult.error?<p>Revenue records could not be loaded.</p>:!revenues.length?<p>No revenue recorded.</p>:<div className="data-table-wrap"><table className="data-table"><thead><tr><th>Description</th><th>Amount</th><th>Status</th><th>Received</th></tr></thead><tbody>{revenues.map(item=><tr key={item.id}><td>{item.description}</td><td>{Number(item.amount).toLocaleString('en-ET')} {item.currency}</td><td>{item.payment_status}</td><td>{item.received_on || '—'}</td></tr>)}</tbody></table></div>}</section>
    <p className="workspace-foot">Summary totals are grouped by currency and include only the latest 100 records in each table.</p>
  </div></main>;
}
