import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { jsonLd, SITE_NAME, SITE_URL, youtubeId } from "@/lib/site";
import type { Project } from "@/lib/types";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getContent()).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary || project.description,
    alternates: { canonical: `/projects/${slug}` },
    ...(project.image && {
      openGraph: {
        siteName: SITE_NAME,
        type: "article",
        images: [{ url: project.image, alt: project.image_alt }],
      },
    }),
  };
}

function Media({ project }: { project: Project }) {
  const video = youtubeId(project.link);
  if (video) {
    return (
      <div className="project-media">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video}`}
          title={`${project.title} demo video`}
          allow="encrypted-media; picture-in-picture; fullscreen"
          loading="lazy"
        />
      </div>
    );
  }
  if (!project.image) return null;
  return (
    <div className="project-media">
      <Image
        src={project.image}
        alt={project.image_alt}
        width={2400}
        height={1353}
        sizes="(max-width: 1440px) 90vw, 1296px"
        quality={85}
        preload
      />
    </div>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const { projects } = await getContent();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${SITE_URL}/projects/${slug}`,
          keywords: project.tech.join(", "),
          author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
          ...(project.image && {
            image: new URL(project.image, SITE_URL).href,
          }),
        })}
      />
      <article className="project-page wrap">
        <Link href="/projects" className="back-link">
          All projects
        </Link>
        <h1 className="display">{project.title}</h1>
        <Media project={project} />
        <div className="project-info">
          <div className="project-facts">
            <dl>
              {project.date && (
                <div>
                  <dt>Date</dt>
                  <dd>{project.date}</dd>
                </div>
              )}
              {project.tech.length > 0 && (
                <div>
                  <dt>Built with</dt>
                  <dd>{project.tech.join(", ")}</dd>
                </div>
              )}
            </dl>
            {project.link && (
              <a className="button" href={project.link} target="_blank" rel="noopener">
                {youtubeId(project.link) ? "Watch on YouTube" : "Visit the site"}
              </a>
            )}
          </div>
          <div className="project-body">
            <p>{project.description}</p>
            {project.highlights.length > 0 && (
              <>
                <h2>What I built</h2>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </article>
      {next !== project && (
        <Link href={`/projects/${next.slug}`} className="next-project on-black wrap">
          <p>Next project</p>
          <span className="display">{next.title}</span>
        </Link>
      )}
    </>
  );
}
