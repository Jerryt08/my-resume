import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>{profile.name}</p>
      <p>Built with Next.js for a focused, recruiter-friendly job search presence.</p>
    </footer>
  );
}
