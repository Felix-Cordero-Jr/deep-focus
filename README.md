# Deep Focus (Next.js + Vercel + Supabase)

A deep focus app with:
- Modules (content + checklists + reflections)
- Focus sessions (single-tasking timer)
- Distraction log
- Routine builder
- Admin dashboard (users + modules CMS + basic analytics)

## 1) Setup Supabase
1. Create a Supabase project
2. Run your **SQL schema + RLS** in Supabase SQL Editor (use the schema you generated)
3. Enable Email/Password auth in Supabase

## 2) Setup environment variables
Copy `.env.local.example` to `.env.local` and fill:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_APP_URL`

Stripe (optional for MVP):
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PRICE_ID`

## 3) Install & run
```bash
npm install
npm run dev
```

## 4) Admin access
To make an account admin:
- In Supabase Table Editor > `profiles`, set `role` to `admin` for your user_id.

Then open:
- `/admin`

## Notes / Next steps
- Stripe webhook route is included but needs a Supabase service-role key to update subscription status securely.
- For production:
  - add rate limiting on /api/events
  - add a proper charting library for admin analytics
  - implement full module checklist UI (currently minimal reflection/status)
