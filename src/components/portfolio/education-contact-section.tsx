import Link from "next/link";
import { FiDownload, FiMail, FiPhone } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { PortfolioData } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { SectionShell } from "./section-shell";

type EducationContactSectionProps = {
  data: PortfolioData;
};

export function EducationContactSection({ data }: EducationContactSectionProps) {
  return (
    <SectionShell
      id="contact"
      intro={
        <SectionHeading
          eyebrow="Credentials"
          title="Academic depth, continuous learning, and a direct contact path."
          copy="Education and contact now sit together so the page closes on credibility and action rather than extra filler."
        />
      }
      bodyClassName="closing-grid"
    >
      <div className="stacked-cards">
        {data.education.map((item) => (
          <article className="glass-card" key={`${item.degree}-${item.period}`}>
            <span className="card-tag">{item.period}</span>
            <h3>{item.degree}</h3>
            <p>{item.institute}</p>
            <strong>{item.score}</strong>
          </article>
        ))}
        {data.courses.map((course) => (
          <article className="glass-card" key={course}>
            <span className="card-tag">Course</span>
            <h3>{course}</h3>
          </article>
        ))}
      </div>

      <div className="closing-stack">
        <div className="contact-card">
          <span className="card-tag">Contact</span>
          <h3>Available for internships, software roles, and product collaborations.</h3>
          <a href={data.links.email}>
            <FiMail />
            <span>{data.email}</span>
          </a>
          <a href={`tel:${data.phone.replace(/\s+/g, "")}`}>
            <FiPhone />
            <span>{data.phone}</span>
          </a>
          <Link href={data.links.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin />
            <span>LinkedIn</span>
          </Link>
          <Link href={data.links.github} target="_blank" rel="noreferrer">
            <FaGithub />
            <span>GitHub</span>
          </Link>
          <a className="secondary-button download-link" href={data.profileImage} download>
            <FiDownload />
            Download profile asset
          </a>
        </div>

        <div className="mini-panels">
          {data.extras.extracurriculars.map((item) => (
            <article className="glass-card" key={item}>
              <span className="card-tag">Extracurricular</span>
              <p>{item}</p>
            </article>
          ))}
          {data.extras.hobbies.map((item) => (
            <article className="glass-card" key={item}>
              <span className="card-tag">Personal</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
