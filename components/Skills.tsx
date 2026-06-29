import { skills } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        eyebrow="Skills"
        title="Tools and technologies"
        description="Grouped from the resume so recruiters can scan the stack quickly."
      />
      <div className="skills-grid">
        {skills.map((group) => (
          <article className="skill-card" key={group.name}>
            <h3>{group.name}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
