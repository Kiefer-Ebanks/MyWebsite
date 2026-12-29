import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { slides, projects, films, photos, storyboards } = await getContent();
  return [
    {
      url: SITE_URL,
      images: [
        ...[...slides, ...projects, ...films, ...photos].map((item) => item.image),
        ...storyboards.map((storyboard) => storyboard.pages[0]),
      ]
        .filter(Boolean)
        .map((image) => new URL(image, SITE_URL).href),
    },
  ];
}
