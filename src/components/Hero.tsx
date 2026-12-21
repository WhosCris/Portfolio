import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero container">
      <h1>{site.headline}</h1>
      <p className="lead">{site.subheadline}</p>
      <div className="cta-row">
        <a href="#proyectos" className="btn btn--primary">Ver casos de estudio</a>
        <a href={site.socials.github} className="btn btn--outline" target="_blank" rel="noreferrer">
          <GitHubIcon /> GitHub
        </a>
        <a href={site.socials.linkedin} className="btn btn--outline" target="_blank" rel="noreferrer">
          <LinkedInIcon /> LinkedIn
        </a>
      </div>
    </section>
  );
}
