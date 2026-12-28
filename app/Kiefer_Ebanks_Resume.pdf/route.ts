import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

/**
 * Keeps the resume at one address that never changes, so links shared before
 * the redesign keep working and always open the newest upload.
 */
export async function GET() {
  const { settings } = await getContent();

  // The starting resume is a file on this site.
  if (settings.resume_pdf.startsWith("/")) {
    return new Response(null, {
      status: 307,
      headers: { Location: settings.resume_pdf },
    });
  }

  // Browsers ignore "download" for files on other sites, so pass it through.
  const file = await fetch(settings.resume_pdf);
  if (!file.ok) return new Response("Resume not found", { status: 404 });
  return new Response(file.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
