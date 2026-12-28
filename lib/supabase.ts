import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./supabase-config";

/** A client for one request, which acts as the given user if there is a token. */
export function serverClient(accessToken?: string): SupabaseClient {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    ...(accessToken && {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
    }),
  });
}

let browser: SupabaseClient | undefined;

/** The one client the admin page shares, which keeps the login session. */
export const browserClient = () =>
  (browser ??= createClient(SUPABASE_URL, SUPABASE_KEY));
