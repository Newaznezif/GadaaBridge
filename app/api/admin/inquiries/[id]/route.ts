import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const allowedStatuses = new Set(['new','reviewing','quoted','accepted','declined','completed']);

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });

  const userId = typeof claims.claims.sub === 'string' ? claims.claims.sub : '';
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userId).maybeSingle();
  if (!['admin','facilitator'].includes(profile?.role || '')) {
    return NextResponse.json({ error: 'Staff permission required.' }, { status: 403 });
  }

  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: 'Invalid inquiry identifier.' }, { status: 400 });
  }

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 }); }
  const status = body && typeof body === 'object' ? (body as Record<string, unknown>).status : null;
  if (typeof status !== 'string' || !allowedStatuses.has(status)) {
    return NextResponse.json({ error: 'Invalid inquiry status.' }, { status: 400 });
  }

  const { error } = await supabase.from('service_requests')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) return NextResponse.json({ error: 'The inquiry status could not be updated.' }, { status: 400 });
  return NextResponse.json({ ok: true, status });
}
