# Devaix Landing Page

Marketing site for Devaix with an early-access signup flow backed by Supabase.

## Run Locally

Prerequisites: Node.js 20+

1. Install dependencies:
   `npm install`
2. Create a Supabase project and table:

```sql
create table early_access (
  id bigserial primary key,
  email text not null,
  normalized_email text not null unique,
  submitted_at timestamptz not null default now(),
  source text not null default 'landing-page',
  ip_address text,
  user_agent text
);
```

3. Add environment variables in `.env.local` or your host dashboard:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_EARLY_ACCESS_TABLE=early_access
```

4. Start the frontend and local API together:
   `npm run dev`
5. Open `http://localhost:3000`

Submitted emails are stored in Supabase.

## Production

1. Add these server-only environment variables in your hosting provider:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-secret-or-service-role-key
SUPABASE_EARLY_ACCESS_TABLE=early_access
PORT=8787
```

2. For Vercel, import the repository and set the project root to `mindtrace` if the repo contains other folders.
3. Vercel should use:
   `Build Command: npm run build`
   `Output Directory: dist`
4. Deploy. The frontend is served from `dist`, and the backend routes are implemented as Vercel Functions in `api/health.ts` and `api/early-access.ts`.

Environment variables:

- `PORT`: HTTP port for local or non-Vercel Express runs. Defaults to `8787`.
- `SUPABASE_URL`: Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-side Supabase key used by the Express API.
- `SUPABASE_EARLY_ACCESS_TABLE`: Optional override for the signup table. Defaults to `early_access`.

Keep `SUPABASE_SERVICE_ROLE_KEY` on the server only. Do not expose it to the client.
Enable RLS on `early_access` and do not create public insert/read policies if all access should stay behind this backend.
