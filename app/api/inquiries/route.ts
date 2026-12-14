import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const allowedServices = new Set([
  'Digital peace campaign',
  'Leadership and communication workshop',
  'Youth engagement and dialogue',
  'Partnership discussion',
  'Other',
]);

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).host !== request.nextUrl.host) {
        return jsonError('Request origin is not allowed.', 403);
      }
    } catch {
      return jsonError('Invalid request origin.', 403);
    }
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return jsonError('Content-Type must be application/json.', 415);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError('The request body must be valid JSON.', 400);
  }

  if (!body || typeof body !== 'object') {
    return jsonError('Invalid inquiry payload.', 400);
  }

  const input = body as Record<string, unknown>;
  const contactName = typeof input.contactName === 'string' ? input.contactName.trim() : '';
  const contactEmail = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
  const organizationName = typeof input.organization === 'string' ? input.organization.trim() : '';
  const serviceType = typeof input.interest === 'string' ? input.interest : '';
  const message = typeof input.message === 'string' ? input.message.trim() : '';

  if (contactName.length < 2 || contactName.length > 120) {
    return jsonError('Enter a name between 2 and 120 characters.', 400);
  }
  if (contactEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return jsonError('Enter a valid email address.', 400);
  }
  if (!allowedServices.has(serviceType)) {
    return jsonError('Choose one of the listed service interests.', 400);
  }
  if (organizationName.length > 180 || message.length > 5000) {
    return jsonError('One or more fields exceed the allowed length.', 400);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !publishableKey) {
    return jsonError('Institutional inquiry submissions are not configured yet. Please contact the project team directly.', 503);
  }

  let endpoint: URL;
  try {
    endpoint = new URL('/rest/v1/service_requests', supabaseUrl);
  } catch {
    return jsonError('The database endpoint is misconfigured.', 500);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        contact_name: contactName,
        contact_email: contactEmail,
        organization_name: organizationName || null,
        service_type: serviceType,
        message,
        source: 'website',
        status: 'new',
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      // Do not return database details or credentials to the public client.
      return jsonError('The inquiry could not be saved. Please try again later.', 502);
    }

    return NextResponse.json({ ok: true, message: 'Your inquiry has been received.' }, { status: 201 });
  } catch {
    return jsonError('The inquiry service is temporarily unavailable.', 503);
  }
}
