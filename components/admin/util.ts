export const message = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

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
