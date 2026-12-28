import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  // The date stays on the same line as the last word of the title.
  const words = project.title.split(" ");
  const lastWord = words.pop();

  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      {project.image ? (
        <div className="project-image">
          <Image
            src={project.image}
            alt={project.image_alt}
            fill
            // Wide screenshots are cropped to a square, so ask for extra width.
            sizes="(max-width: 700px) 120vw, 75vw"
            style={{ objectPosition: project.image_focus }}
          />
        </div>
      ) : (
        <div className="project-image project-noimage display" aria-hidden="true">
          {project.title}
        </div>
      )}
      <div className="project-panel">
        <h3>
          {words.join(" ")}{" "}
          <span>
            {lastWord}
            {project.date && <time>{project.date}</time>}
          </span>
        </h3>
        <p>{project.summary}</p>
        <p>{project.tech.join(", ")}</p>
      </div>
    </Link>
  );
}
