import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, photos, films } = await getContent();
  return [
    {
      url: SITE_URL,
      images: [...projects, ...films, ...photos]
        .filter((item) => item.image)
        .map((item) => new URL(item.image, SITE_URL).href),
    },
  ];
}
