import { site } from "@/data/site";
import CopyEmail from "./CopyEmail";
import { GitHubIcon, LinkedInIcon, InstagramIcon, YouTubeIcon } from "./Icons";
import { DecodeText, SectionDivider, TextReveal } from "./MotionEffects";
import TypewriterText from "./TypewriterText";

export default function Footer() {
  const { github, linkedin, Instagram, youtube } = site.socials;
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="mono muted small">
          © {new Date().getFullYear()} {site.name} — {site.tag}
        </p>
        <nav aria-label="Redes" className="footer__links mono">
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon size={14} /> GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon size={14} /> LinkedIn
          </a>
          <a href={Instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <InstagramIcon size={14} /> Instagram
          </a>
          <a href={youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
            <YouTubeIcon size={14} /> YouTube
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function ContactCard() {
  const { github, linkedin, Instagram, youtube } = site.socials;
  return (
    <section id="contacto" className="contact-col scroll-mt-24">
      <div className="section__head">
        <h2>
          <TextReveal>
            <TypewriterText text="Contacto" speed={30} />
          </TextReveal>
        </h2>
        <span className="section__counter">
          <DecodeText text="[ 03 / 03 ]" />
        </span>
      </div>
      <SectionDivider />
      <div className="contact-card">
        <h3>
          <TypewriterText text="¿Tienes un proyecto o una idea?" speed={30} />
        </h3>
        <div className="cta-row cta-row--tight">
          <CopyEmail email={site.email} />
          <span className="mono muted small">{site.email}</span>
        </div>
        <nav aria-label="Redes de contacto" className="contact-socials">
          <a href={github} target="_blank" rel="noreferrer">
            <GitHubIcon size={16} /> GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon size={16} /> LinkedIn
          </a>
          <a href={Instagram} target="_blank" rel="noreferrer">
            <InstagramIcon size={15} /> Instagram
          </a>
          <a href={youtube} target="_blank" rel="noreferrer">
            <YouTubeIcon size={16} /> YouTube
          </a>
        </nav>
      </div>
    </section>
  );
}
