import { SUPABASE_KEY, SUPABASE_URL } from "../../lib/supabase-config";

/**
 * Supabase pauses free projects after a week without activity, which would
 * take the images and /admin offline. One small read a day prevents that.
 */
async function keepAwake() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/settings?select=id`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
}

export default keepAwake;

export const config = { schedule: "@daily" };
