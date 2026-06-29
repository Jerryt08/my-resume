import { profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function About() {
  return (
    <section id="about" className="section">
      <SectionHeader
        eyebrow="About"
        title="Production-minded engineering across backend, cloud, and support workflows."
      />
      <div className="body-panel">
        <p>{profile.summary}</p>
      </div>
    </section>
  );
}
