# Gadaa Bridge

Youth engagement and institutional collaboration platform by UnityWorks Digital, starting in Ambo, Oromia, Ethiopia.

## Purpose

Gadaa Bridge connects institutions with young people through structured dialogue, leadership and communication workshops, digital peace campaigns, and community activities.

## Core services

- Digital peace campaigns and media packages.
- Communication, teamwork, leadership and peaceful conflict-resolution workshops.
- Institutional youth engagement, consultations and facilitated dialogue.

## Technology

- Next.js 15, React 19 and TypeScript.
- Vercel for application hosting.
- Supabase Postgres and Auth (integration scaffold and schema included).

## Repository structure

- `app/page.tsx` — public landing page.
- `app/api/inquiries/route.ts` — validated institutional inquiry endpoint.
- `supabase/schema.sql` — initial database schema, role model and row-level security policies.
- `.env.example` — required public Supabase configuration variables.

## Supabase setup

1. Create a dedicated Supabase project for Gadaa Bridge. Do not reuse a database belonging to another application.
2. Open the SQL Editor in that project and run `supabase/schema.sql`.
3. In the project API settings, obtain the Project URL and publishable key.
4. Add these Vercel environment variables for Production, Preview and Development:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
5. Redeploy the Vercel project after adding the variables.

The schema grants public users permission to submit website inquiries and read published activities/campaigns only. Participant records, institutional records, moderation, and financial data are protected by row-level security. The initial admin role must be assigned deliberately by a trusted project owner using the Supabase SQL Editor; self-registration always creates a participant profile.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Data and safeguarding

- Initial milestone numbers displayed on the website are proposed targets, not achieved results.
- Collect only information needed for participation and service delivery.
- Obtain explicit, separate consent for participation and for media use.
- Do not store passwords, service-role keys, or database secrets in client-side code.
- Restrict finance records to the finance and admin roles.
- Review and adapt the schema, privacy notice, retention rules, and safeguarding procedures before collecting real participant data.

## Current implementation status

The public website is deployed. The inquiry API and database schema are committed, but persistent inquiry submission remains disabled until a dedicated Supabase project is provisioned, the schema is applied, and the two required Vercel environment variables are configured.
