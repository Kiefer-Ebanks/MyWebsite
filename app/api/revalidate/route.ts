import { revalidatePath } from "next/cache";
import { serverClient } from "@/lib/supabase";

/** Called by /admin after each save, so changes show on the site right away. */
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
  const db = token ? serverClient(token) : null;
  if (!db) return Response.json({ error: "Not signed in" }, { status: 401 });

  const { data: isAdmin, error } = await db.rpc("is_admin");
  if (error || !isAdmin) {
    return Response.json({ error: "Not allowed" }, { status: 403 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  return Response.json({ ok: true });
}
