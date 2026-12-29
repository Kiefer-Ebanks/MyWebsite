import type { SupabaseClient } from "@supabase/supabase-js";
import { seed } from "./seed";
import type { TableName } from "./types";

const BUCKET = "media";
const YEAR = "31536000";
const MAX_SIDE = 2400;

/** Shrinks a photo to a sensible size, so a camera original never slows the site. */
export async function shrinkImage(file: Blob): Promise<Blob> {
  if (file.type === "image/svg+xml") return file;

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This picture can't be read. Try a JPG, PNG or WebP file.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvasToBlob(canvas);
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  const encode = (type: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.86));
  return encode("image/webp").then(async (webp) => {
    // Browsers that cannot write WebP hand back a PNG, which would be huge.
    const blob = webp?.type === "image/webp" ? webp : await encode("image/jpeg");
    if (!blob) throw new Error("This picture couldn't be prepared for upload.");
    return blob;
  });
}

const EXTENSIONS: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
};

/** "Café photo (1).JPG" becomes "cafe-photo-1", which is safe in an address. */
function slug(fileName: string) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 60)
    .replace(/^-|-$/g, "");
}

/**
 * Uploads a file and returns its public address. The address keeps the file's
 * name, which helps image search. The short ending keeps two files with the same
 * name apart, and stops browsers from showing an old copy after a replacement.
 */
export async function upload(
  db: SupabaseClient,
  folder: string,
  file: Blob,
  fileName: string,
) {
  const name = [slug(fileName), crypto.randomUUID().slice(0, 8)].filter(Boolean).join("-");
  const path = `${folder}/${name}.${EXTENSIONS[file.type] ?? "bin"}`;
  const { error } = await db.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: YEAR });
  if (error) throw new Error(`Upload failed: ${error.message}`);
  return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Deletes files that nothing uses any more. Ignores addresses outside storage. */
export async function removeFiles(db: SupabaseClient, urls: string[]) {
  const marker = `/object/public/${BUCKET}/`;
  const paths = urls
    .filter((url) => url.includes(marker))
    .map((url) => decodeURIComponent(url.split(marker)[1]));
  if (paths.length) await db.storage.from(BUCKET).remove(paths);
}

/** Refreshes the public pages. Returns a message to show the person. */
export async function publish(db: SupabaseClient): Promise<string> {
  const { data } = await db.auth.getSession();
  const response = await fetch("/api/revalidate", {
    method: "POST",
    headers: { Authorization: `Bearer ${data.session?.access_token}` },
  }).catch(() => null);
  return response?.ok
    ? "Saved. Your site is updated."
    : "Saved. Your site will show the change within an hour.";
}

/** Turns each page of a PDF into a picture, which is what the site shows. */
export async function pdfToImages(file: File): Promise<Blob[]> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerPort ??= new Worker(
    new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
    { type: "module" },
  );
  const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const pages: Blob[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    const width = page.getViewport({ scale: 1 }).width;
    const viewport = page.getViewport({ scale: 1700 / width });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
    pages.push(await canvasToBlob(canvas));
  }
  await pdf.loadingTask.destroy();
  return pages;
}

/** Copies the starting content and its images into an empty database. */
export async function importSeed(
  db: SupabaseClient,
  onProgress: (message: string) => void,
) {
  const { settings, ...tables } = seed;

  const copies = new Map<string, string>();
  JSON.stringify(seed, (_, value) => {
    if (typeof value === "string" && value.startsWith("/media/")) copies.set(value, "");
    return value;
  });

  let done = 0;
  const waiting = [...copies.keys()];
  const worker = async () => {
    for (let path = waiting.pop(); path; path = waiting.pop()) {
      const file = await fetch(path);
      if (!file.ok) throw new Error(`Couldn't read ${path}`);
      const name = path.replace("/media/", "start/");
      const { error } = await db.storage.from(BUCKET).upload(name, await file.blob(), {
        contentType: file.headers.get("content-type")?.split(";")[0],
        cacheControl: YEAR,
      });
      // "Already there" means an earlier try got this far.
      if (error && !/exists/i.test(error.message)) {
        throw new Error(`Upload failed: ${error.message}`);
      }
      copies.set(path, db.storage.from(BUCKET).getPublicUrl(name).data.publicUrl);
      onProgress(`Copying images: ${++done} of ${copies.size}`);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);

  const moved = <T,>(value: T): T =>
    JSON.parse(JSON.stringify(value), (_, v) => copies.get(v) ?? v);

  onProgress("Copying text");
  for (const [table, rows] of Object.entries(tables) as [TableName, object[]][]) {
    // Clears what an interrupted import left behind.
    const cleared = await db.from(table).delete().not("id", "is", null);
    if (cleared.error) throw new Error(cleared.error.message);
    // The database gives each row its real id.
    const { error } = await db.from(table).insert(
      moved(rows).map((row) =>
        Object.fromEntries(Object.entries(row).filter(([key]) => key !== "id")),
      ),
    );
    if (error) throw new Error(error.message);
  }

  // Last, because a settings row is what marks the import as finished.
  const { error } = await db.from("settings").insert(moved(settings));
  if (error) throw new Error(error.message);
}
