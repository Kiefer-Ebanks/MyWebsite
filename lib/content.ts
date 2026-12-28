import { cache } from "react";
import { seed } from "./seed";
import { serverClient } from "./supabase";
import type { Content, TableName } from "./types";

const TABLES: TableName[] = [
  "slides",
  "projects",
  "skills",
  "jobs",
  "films",
  "photos",
];

/**
 * Everything the public pages show. Uses the starting content until Supabase
 * is connected and imported. A database error throws on purpose, so visitors
 * keep seeing the last good page instead of outdated starting content.
 */
export const getContent = cache(async (): Promise<Content> => {
  const db = serverClient();
  if (!db) return seed;

  const [settings, ...lists] = await Promise.all([
    db.from("settings").select("*").maybeSingle(),
    ...TABLES.map((table) => db.from(table).select("*").order("position")),
  ]);

  const failed = [settings, ...lists].find((result) => result.error);
  if (failed) throw new Error(`Supabase: ${failed.error!.message}`);
  if (!settings.data) return seed;

  return {
    settings: settings.data,
    ...Object.fromEntries(TABLES.map((table, i) => [table, lists[i].data])),
  } as Content;
});
