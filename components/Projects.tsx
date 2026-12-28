"use client";

import { useState } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

export function Projects({ projects }: { projects: Project[] }) {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="projects wrap">
      <h2 className="display">Projects</h2>
      <div id="project-grid" className="project-grid">
        {[...featured, ...rest].map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            hidden={!project.featured && !showAll}
          />
        ))}
      </div>
      {rest.length > 0 && (
        <button
          type="button"
          className="button"
          aria-expanded={showAll}
          aria-controls="project-grid"
          onClick={(event) => {
            const button = event.currentTarget;
            setShowAll(!showAll);
            // Closing shortens the page a lot, so keep the person at the button.
            if (showAll) {
              requestAnimationFrame(() =>
                button.scrollIntoView({ block: "center", behavior: "instant" }),
              );
            }
          }}
        >
          {showAll ? "Show fewer projects" : `See all ${projects.length} projects`}
        </button>
      )}
    </section>
  );
}
