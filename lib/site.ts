export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kieferebanks.netlify.app"
).replace(/\/$/, "");

export const SITE_NAME = "Kiefer Ebanks";

/** Always serves the current resume, whichever file /admin last uploaded. */
export const RESUME_PATH = "/Kiefer_Ebanks_Resume.pdf";

export const jsonLd = (data: object) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
