import type { Metadata } from "next";
import { Carousel } from "@/components/Carousel";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Resume } from "@/components/Resume";
import { Skills } from "@/components/Skills";
import { Storyboards } from "@/components/Storyboards";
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
  const { slides, projects, skills, jobs, films, photos, storyboards, settings } =
    await getContent();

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
      <Experience jobs={jobs} />
      <Projects projects={projects} />
      <Skills skills={skills} />
      <Resume pages={settings.resume_pages} />
      <section id="creative" className="creative">
        <h2 className="display wrap">Creative</h2>
        <Carousel kind="films" items={films} />
        <Carousel kind="photos" items={photos} />
        <Storyboards storyboards={storyboards} />
      </section>
      <Contact settings={settings} />
    </>
  );
}
