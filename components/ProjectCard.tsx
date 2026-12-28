import Image from "next/image";
import type { Project } from "@/lib/types";

export function ProjectCard({
  project,
  hidden,
}: {
  project: Project;
  hidden: boolean;
}) {
  // The date stays on the same line as the last word of the title.
  const words = project.title.split(" ");
  const lastWord = words.pop();

  const content = (
    <>
      {project.image ? (
        <div className="project-image">
          <Image
            src={project.image}
            alt={project.image_alt}
            fill
            // Wide screenshots are cropped to a square, so ask for extra width.
            sizes="(max-width: 700px) 120vw, (max-width: 960px) 75vw, 50vw"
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
    </>
  );

  return project.link ? (
    <a
      className="project-card"
      href={project.link}
      target="_blank"
      rel="noopener"
      hidden={hidden}
    >
      {content}
    </a>
  ) : (
    // Focusable, so the details also open for people using a keyboard.
    <div className="project-card" tabIndex={0} role="group" aria-label={project.title} hidden={hidden}>
      {content}
    </div>
  );
}
