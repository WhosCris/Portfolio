import { site } from "@/data/site";
import CopyEmail from "./CopyEmail";

export default function Footer() {
  const { github, linkedin, x, youtube } = site.socials;
  return (
    <footer id="contacto" className="footer">
      <div className="container footer__inner">
        <h2>¿Tienes un proyecto o una idea?</h2>
        <div className="cta-row">
          <CopyEmail email={site.email} />
          <span className="mono muted">{site.email}</span>
        </div>
        <nav aria-label="Redes" className="footer__links mono">
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={x} target="_blank" rel="noreferrer">X</a>
          <a href={youtube} target="_blank" rel="noreferrer">YouTube</a>
        </nav>
        <p className="mono muted small">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
