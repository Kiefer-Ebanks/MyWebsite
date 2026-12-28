import type { Job } from "@/lib/types";

export function Experience({ jobs }: { jobs: Job[] }) {
  return (
    <section id="experience" className="on-black">
      <div className="experience wrap">
        <h2 className="display">Experience</h2>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.id} className="job">
              <p className="job-date">{job.date}</p>
              <div>
                <h3>{job.title}</h3>
                <p className="job-company">
                  {job.company} <span>{job.location}</span>
                </p>
                <ul>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
