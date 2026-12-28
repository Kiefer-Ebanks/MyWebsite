export const message = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

export const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Drops the empty lines and stray spaces people leave while typing. */
export const tidy = (values: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      Array.isArray(value)
        ? value.map((line) => String(line).trim()).filter(Boolean)
        : typeof value === "string"
          ? value.trim()
          : value,
    ]),
  );
