# Kiefer Ebanks's website

Next.js site on Netlify. Text, images and the resume live in Supabase and are
edited at `/admin`.

Until content is imported into Supabase, the site shows the starting content in
`lib/seed.ts`.

## Supabase

The project and its public key are set in `lib/supabase-config.ts`. To move to a
new project:

1. **Authentication > Users > Add user**: create your login, with "Auto Confirm
   User" on.
2. **SQL Editor**: paste all of `supabase/schema.sql` and run it. It creates the
   tables, image storage and access rules, and makes the login from step 1 the
   admin.
3. **Authentication > Sign In / Providers**: turn off "Allow new users to sign
   up". (Other logins couldn't edit anything anyway.)
4. **Authentication > URL Configuration**: set the Site URL to
   `https://kieferebanks.netlify.app` and add
   `https://kieferebanks.netlify.app/admin` as a redirect URL, so "Forgot
   password?" works.
5. Put the project's URL and publishable key in `lib/supabase-config.ts`, or in
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never
   use the secret key.
6. Deploy, sign in at `/admin` and press **Import my content**.

## Run it locally

```sh
npm install
npm run dev
```

## Where things are

- `app/(site)`: the public pages
- `app/admin`, `components/admin`: the editor. To add a field, add a column in
  `supabase/schema.sql` and a line in `components/admin/sections.ts`.
- `lib/content.ts`: loads what the public pages show
- `netlify/functions/keep-awake.mts`: a daily request that stops Supabase from
  pausing a free project after a quiet week
