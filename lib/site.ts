export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kieferebanks.netlify.app"
).replace(/\/$/, "");

export const SITE_NAME = "Kiefer Ebanks";

/** Always serves the current resume, whichever file /admin last uploaded. */
export const RESUME_PATH = "/Kiefer_Ebanks_Resume.pdf";

/** Pulls the video id out of any common YouTube link, or returns null. */
export function youtubeId(link: string): string | null {
  const match = link.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/,
  );
  return match ? match[1] : null;
}

export const jsonLd = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
