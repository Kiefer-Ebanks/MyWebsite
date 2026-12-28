import type { Skill } from "@/lib/types";

const GROUPS = [
  ["languages", "Languages and frameworks"],
  ["tools", "Tools and technologies"],
] as const;

export function Skills({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="skills on-black wrap">
      <h2 className="display">Skills</h2>
      {GROUPS.map(([category, label]) => (
        <div key={category} className="skill-group">
          <h3>{label}</h3>
          <ul>
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <li key={skill.id}>
                  {skill.icon && (
                    // Small vector icons gain nothing from image resizing.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={skill.icon} alt="" width={30} height={30} loading="lazy" />
                  )}
                  {skill.name}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
