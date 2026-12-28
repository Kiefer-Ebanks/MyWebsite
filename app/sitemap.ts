import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, photos, films } = await getContent();
  const full = (image: string) => new URL(image, SITE_URL).href;
  return [
    {
      url: SITE_URL,
      images: [...films, ...photos].map((item) => full(item.image)),
    },
    { url: `${SITE_URL}/projects` },
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      ...(project.image && { images: [full(project.image)] }),
    })),
  ];
}
