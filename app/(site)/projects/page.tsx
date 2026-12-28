import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { getContent } from "@/lib/content";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web and mobile apps built by Kiefer Ebanks, with the tech behind each one.",
  alternates: { canonical: "/projects" },
};

export default async function Projects() {
  const { projects } = await getContent();
  return (
    <section className="projects wrap">
      <h1 className="display">Projects</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
