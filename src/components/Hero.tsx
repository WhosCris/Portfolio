import { site } from "@/data/site";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { DecodeText, TextReveal } from "./MotionEffects";
import TypewriterText from "./TypewriterText";

export default function Hero() {
  return (
    <section className="hero-split">
      <div className="status-pill">
        <span className="status-dot status-dot--pulse" aria-hidden="true" />
        <DecodeText text={site.status} />
      </div>

      <h1>
        <TextReveal trigger="load">
          <TypewriterText text={site.headline} speed={30} />
        </TextReveal>
      </h1>
      <p className="lead">
        <TypewriterText text={site.subheadline} speed={13} />
      </p>

      <div className="cta-row">
        <a href="#proyectos" className="btn btn--primary">
          Ver casos de estudio
          <ArrowUpRightIcon />
        </a>
        <a
          href={site.socials.github}
          className="btn btn--outline"
          target="_blank"
          rel="noreferrer"
        >
          <GitHubIcon /> GitHub
        </a>
        <a
          href={site.socials.linkedin}
          className="btn btn--outline"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon /> LinkedIn
        </a>
      </div>
    </section>
  );
}
