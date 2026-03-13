import type { IconType } from "react-icons";
import {
  FiBox,
  FiCpu,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiSend,
  FiZap,
} from "react-icons/fi";
import {
  FaAws,
  FaBootstrap,
  FaCss3Alt,
  FaDatabase,
  FaFire,
  FaGithub,
  FaGoogle,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import type { PortfolioData } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

const techIcons: Record<string, IconType> = {
  Java: FaJava,
  Python: FaPython,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  Bootstrap: FaBootstrap,
  JavaScript: FaJs,
  ReactJS: FaReact,
  "React.js": FaReact,
  ExpressJS: FaNodeJs,
  "Node.js": FaNodeJs,
  "Express.js": FaNodeJs,
  MongoDB: FaDatabase,
  MySQL: FaDatabase,
  Firebase: FaFire,
  AWS: FaAws,
  GCP: FaGoogle,
  GitHub: FaGithub,
  Postman: FiSend,
  "OpenAI API": FiCpu,
  Streamlit: FiGlobe,
  "REST APIs": FiGlobe,
  "Power Apps": FiGrid,
  "Power Automate": FiZap,
  "SharePoint Online": FiLayers,
  Dataverse: FaDatabase,
  "Copilot Studio": FiCpu,
};

type SkillsSectionProps = {
  data: PortfolioData;
};

export function SkillsSection({ data }: SkillsSectionProps) {
  return (
    <SectionShell
      id="skills"
      intro={
        <SectionHeading
          eyebrow="Stack"
          title="Tools grouped around delivery, not just listed."
          copy="The technical grid stays visual while the soft-skill layer stays compact, so the section supports scanning instead of becoming another long list."
        />
      }
      bodyClassName="skills-layout"
    >
      <div className="logo-grid">
        {data.skills.technical.map((skill) => {
          const Icon = techIcons[skill] ?? FiBox;

          return (
            <div className="logo-card" key={skill}>
              <Icon />
              <span>{skill}</span>
            </div>
          );
        })}
      </div>
      <aside className="soft-skills-card">
        <span className="card-tag">Professional strengths</span>
        <h3>How I work with teams and ambiguity.</h3>
        <div className="chip-row">
          {data.skills.professional.map((skill) => (
            <span className="chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </aside>
    </SectionShell>
  );
}
