import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>{profile.name}</p>
      <p> Open for work.</p>
    </footer>
  );
}
