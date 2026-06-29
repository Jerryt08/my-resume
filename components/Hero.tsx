import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-statement">{profile.valueStatement}</p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button primary" href="#contact">
            Contact me
          </a>
          <a className="button secondary" href="/resume.pdf">
            Download resume
          </a>
        </div>
      </div>
      <aside className="hero-panel" aria-label="Career focus">
        <p>Focus</p>
        <ul>
          <li>Backend systems</li>
          <li>AWS serverless architecture</li>
          <li>Production reliability</li>
          <li>Operational visibility</li>
        </ul>
      </aside>
    </section>
  );
}
