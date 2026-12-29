import { cache } from "react";
import { seed } from "./seed";
import { sampleStoryboards } from "./sample-storyboards";
import { serverClient } from "./supabase";
import type { Content, TableName } from "./types";

const TABLES: TableName[] = [
  "slides",
  "projects",
  "skills",
  "jobs",
  "films",
  "photos",
  "storyboards",
];

/** The database's answer when a table hasn't been created yet. */
const NO_TABLE = "PGRST205";

/**
 * Everything the public pages show. Uses the starting content until it
 * has been imported into Supabase. A database error throws on purpose, so visitors
 * keep seeing the last good page instead of outdated starting content.
 */
export const getContent = cache(async (): Promise<Content> => {
  const db = serverClient();

  const [settings, ...lists] = await Promise.all([
    db.from("settings").select("*").maybeSingle(),
    ...TABLES.map((table) => db.from(table).select("*").order("position")),
  ]);

  const failed = [settings, ...lists].find(
    (result) => result.error && result.error.code !== NO_TABLE,
  );
  if (failed) throw new Error(`Supabase: ${failed.error!.message}`);
  if (!settings.data) return seed;

  const content = {
    settings: settings.data,
    ...Object.fromEntries(TABLES.map((table, i) => [table, lists[i].data ?? []])),
  } as Content;
  if (process.env.SHOW_SAMPLES && content.storyboards.length === 0) {
    content.storyboards = sampleStoryboards;
  }
  return content;
});
