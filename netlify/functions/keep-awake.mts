/**
 * Supabase pauses free projects after a week without activity, which would
 * take the images and /admin offline. One small read a day prevents that.
 */
async function keepAwake() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return;

  const response = await fetch(`${url}/rest/v1/settings?select=id`, {
    headers: { apikey: key },
  });
  if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
}

export default keepAwake;

export const config = { schedule: "@daily" };
