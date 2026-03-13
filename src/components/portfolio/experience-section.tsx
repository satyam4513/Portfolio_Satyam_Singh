import type { PortfolioData } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

type ExperienceSectionProps = {
  data: PortfolioData;
};

export function ExperienceSection({ data }: ExperienceSectionProps) {
  return (
    <SectionShell
      id="experience"
      intro={
        <SectionHeading
          eyebrow="Experience"
          title="Enterprise systems, automation, and secure operations."
          copy="Each role is presented around scope and outcome so the value is readable in seconds."
        />
      }
      bodyClassName="timeline"
    >
      {data.experience.map((item, index) => (
        <article className="timeline-card" key={`${item.company}-${item.role}`}>
          <div className="timeline-meta">
            <span>{item.period}</span>
            <h3>{item.role}</h3>
            <p>{item.company}</p>
          </div>
          <div className="timeline-content">
            <strong>{item.summary}</strong>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <span className="timeline-index">0{index + 1}</span>
          </div>
        </article>
      ))}
    </SectionShell>
  );
}
