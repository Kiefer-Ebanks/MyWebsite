import type { Metadata } from "next";
import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { Resume } from "@/components/Resume";
import { Skills } from "@/components/Skills";
import { getContent } from "@/lib/content";
import { jsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  return {
    description: settings.description,
    alternates: { canonical: "/" },
  };
}

export default async function Home() {
  const { slides, projects, skills, jobs, films, photos, settings } =
    await getContent();
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: SITE_NAME,
            url: SITE_URL,
            description: settings.description,
            email: settings.email,
            image: slides[0] && new URL(slides[0].image, SITE_URL).href,
            sameAs: [settings.linkedin, settings.github].filter(Boolean),
            knowsAbout: skills.map((skill) => skill.name),
          },
        })}
      />
      <Hero slides={slides} />
      <section id="projects" className="projects wrap">
        <h2 className="display">Projects</h2>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <Link href="/projects" className="button">
          See all {projects.length} projects
        </Link>
      </section>
      <Skills skills={skills} />
      <Experience jobs={jobs} />
      <Resume pages={settings.resume_pages} />
      <section id="creative" className="creative">
        <h2 className="display wrap">Creative</h2>
        <Carousel kind="films" items={films} />
        <Carousel kind="photos" items={photos} />
      </section>
      <Contact settings={settings} />
    </>
  );
}
