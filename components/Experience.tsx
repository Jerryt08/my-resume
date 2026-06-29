import { experiences } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader
        eyebrow="Experience"
        title="Recent work"
        description="Selected experience from production software, cloud infrastructure, incident response, and internal platform work."
      />
      <div className="timeline">
        {experiences.map((item) => (
          <article className="experience-item" key={`${item.company}-${item.dates}`}>
            <div className="experience-heading">
              <div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <div className="experience-meta">
                <span>{item.dates}</span>
                <span>{item.location}</span>
              </div>
            </div>
            {item.summary ? <p className="experience-summary">{item.summary}</p> : null}
            {item.highlights.length > 0 ? (
              <ul className="clean-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
            {item.projects?.map((project) => (
              <div className="nested-project" key={project.name}>
                <h4>{project.name}</h4>
                <ul className="clean-list">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
