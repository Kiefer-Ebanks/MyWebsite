# Kiefer Ebanks's website

Next.js site on Netlify. Text, images and the resume live in Supabase and are
edited at `/admin`.

Until Supabase is connected, the site shows the starting content in
`lib/seed.ts`, so it works from the first deploy.

## Connect Supabase (once)

1. Create a project at [supabase.com](https://supabase.com/dashboard).
2. **Authentication > Users > Add user**: create your login, with "Auto Confirm
   User" on.
3. **SQL Editor**: paste all of `supabase/schema.sql` and run it. It creates the
   tables, image storage and access rules, and makes the login from step 2 the
   admin.
4. **Authentication > Sign In / Providers**: turn off "Allow new users to sign
   up". (Other logins couldn't edit anything anyway.)
5. **Authentication > URL Configuration**: set the Site URL to
   `https://kieferebanks.netlify.app` and add
   `https://kieferebanks.netlify.app/admin` as a redirect URL, so "Forgot
   password?" works.
6. In Netlify, **Project configuration > Environment variables**, add
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from
   Supabase's **Settings > API Keys**. Both are public by design, so leave
   "Contains secret values" off. Never add the secret key.
7. Redeploy, sign in at `/admin` and press **Import my content**.

## Run it locally

```sh
npm install
cp .env.example .env.local   # optional, to use Supabase
npm run dev
```

## Where things are

- `app/(site)`: the public pages
- `app/admin`, `components/admin`: the editor. To add a field, add a column in
  `supabase/schema.sql` and a line in `components/admin/sections.ts`.
- `lib/content.ts`: loads what the public pages show
- `netlify/functions/keep-awake.mts`: a daily request that stops Supabase from
  pausing a free project after a quiet week
