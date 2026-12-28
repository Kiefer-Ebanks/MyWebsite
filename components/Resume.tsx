import Image from "next/image";
import { RESUME_PATH } from "@/lib/site";

export function Resume({ pages }: { pages: string[] }) {
  return (
    <section id="resume" className="resume wrap">
      <div className="resume-intro">
        <h2 className="display">Resume</h2>
        <div className="resume-buttons">
          <a className="button" href={RESUME_PATH} download="Kiefer_Ebanks_Resume.pdf">
            Download PDF
          </a>
          <a
            className="button outline"
            href={RESUME_PATH}
            target="_blank"
            rel="noopener"
          >
            Open in new tab
          </a>
        </div>
      </div>
      <a
        className="resume-pages"
        href={RESUME_PATH}
        target="_blank"
        rel="noopener"
        aria-label="Open the resume PDF"
      >
        {pages.map((page, i) => (
          <Image
            key={page}
            src={page}
            alt={`Kiefer Ebanks resume, page ${i + 1}`}
            width={1406}
            height={1988}
            sizes="(max-width: 900px) 90vw, 860px"
            quality={85}
          />
        ))}
      </a>
    </section>
  );
}
