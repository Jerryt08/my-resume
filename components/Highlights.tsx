import { credentials, projectHighlights } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function Highlights() {
  return (
    <section id="highlights" className="section">
      <SectionHeader
        eyebrow="Highlights"
        title="Projects and credentials"
        description="Resume-backed examples of reliability, platform, integration, and support work."
      />
      <div className="highlight-grid">
        {projectHighlights.map((project) => (
          <article className="highlight-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="credential-grid">
        <article>
          <p className="eyebrow">Certification</p>
          <h3>{credentials.certification.name}</h3>
          <p>{credentials.certification.issuer}</p>
          <p>
            {credentials.certification.issued} | {credentials.certification.expires}
          </p>
        </article>
        <article>
          <p className="eyebrow">Education</p>
          <h3>{credentials.education.degree}</h3>
          <p>{credentials.education.school}</p>
          <p>
            {credentials.education.dates} | {credentials.education.gpa}
          </p>
        </article>
      </div>
    </section>
  );
}
