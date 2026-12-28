/**
 * Which Supabase project the site uses. Both values are public: every visitor's
 * browser gets them, and the access rules in supabase/schema.sql protect the
 * data. Never put a secret key here.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ivcbydcdmhucjxdopyrz.supabase.co";

export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_HqW3MhYHWP5zCQFX6qaliA_M_Qd-8sV";
