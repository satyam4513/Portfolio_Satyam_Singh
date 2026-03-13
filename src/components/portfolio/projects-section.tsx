import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { PortfolioData } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

type ProjectsSectionProps = {
  data: PortfolioData;
};

export function ProjectsSection({ data }: ProjectsSectionProps) {
  return (
    <SectionShell
      id="projects"
      intro={
        <SectionHeading
          eyebrow="Projects"
          title="Selected concepts turned into usable products."
          copy="Project cards are tighter and more directional: one line for the concept, one line for the outcome, and clear next actions when links are available."
        />
      }
      bodyClassName="project-grid"
    >
      {data.projects.map((project) => (
        <article className="project-card" key={project.slug}>
          <div className="project-header">
            <span className="card-tag">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <p>{project.description}</p>
          <strong>{project.outcome}</strong>
          <div className="chip-row">
            {project.stack.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
          <div className="project-links">
            {project.repoUrl ? (
              <Link href={project.repoUrl} target="_blank" rel="noreferrer">
                Repository <FiArrowRight />
              </Link>
            ) : (
              <span>Repository link pending</span>
            )}
            {project.liveUrl ? (
              <Link href={project.liveUrl} target="_blank" rel="noreferrer">
                Live preview <FiArrowRight />
              </Link>
            ) : (
              <span>Live preview pending</span>
            )}
          </div>
        </article>
      ))}
    </SectionShell>
  );
}
