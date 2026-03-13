import type { PortfolioData } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

type ImpactSectionProps = {
  data: PortfolioData;
};

export function ImpactSection({ data }: ImpactSectionProps) {
  return (
    <SectionShell
      intro={
        <SectionHeading
          eyebrow="Impact"
          title="Less text. Stronger signals."
          copy="The portfolio now emphasizes what you build, how you think, and where you create value instead of stacking long descriptive blocks."
        />
      }
      bodyClassName="focus-grid"
    >
      {data.focusAreas.map((item) => (
        <article className="glass-card focus-card" key={item.title}>
          <span className="card-tag">Focus Area</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </SectionShell>
  );
}
