import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** A client that sends the given user's token, or null before setup. */
export function serverClient(accessToken?: string): SupabaseClient | null {
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    ...(accessToken && {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
    }),
  });
}

let browser: SupabaseClient | null = null;

/** The one client the admin page shares, which keeps the login session. */
export function browserClient(): SupabaseClient | null {
  if (!url || !key) return null;
  browser ??= createClient(url, key);
  return browser;
}
