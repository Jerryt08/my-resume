import { profile } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s talk about backend, cloud, or production engineering roles."
        description="I am based in Puerto Rico and open to hybrid or remote opportunities."
      />
      <div className="contact-panel">
        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            {link.label}
          </a>
        ))}
        <a href={`tel:${profile.phone.replaceAll("-", "")}`}>{profile.phone}</a>
      </div>
    </section>
  );
}
