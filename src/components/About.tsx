import { site } from "@/data/site";
import {
  SectionDivider,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from "./MotionEffects";
import TypewriterText from "./TypewriterText";

export default function About() {
  return (
    <section id="experiencia" className="about-col scroll-mt-24">
      <div className="section__head">
        <h2>
          <TextReveal>
            <TypewriterText text="Sobre mí / Filosofía" speed={30} />
          </TextReveal>
        </h2>
      </div>
      <SectionDivider />
      <StaggerGroup className="about-prose">
        {site.about.map((p, i) => (
          <StaggerItem className="about-entry" key={i}>
            <span className="about-entry__status mono" aria-hidden="true">
              [ active ]
            </span>
            <p>
              <TypewriterText text={p} speed={13} />
            </p>
          </StaggerItem>
        ))}
      </StaggerGroup>
      <div className="experience-log">
        <p className="experience-log__heading mono">[ git log --oneline ]</p>
        <ol className="experience-log__list">
          <li className="experience-log__item">
            <time className="experience-log__year mono" dateTime="2026">
              2026
            </time>
            <div className="experience-log__content">
              <h3 className="experience-log__title">
                TuCarta3D <span>·</span>{" "}
                <a href="https://tucarta3d.cl" target="_blank" rel="noreferrer">
                  tucarta3d.cl
                </a>
              </h3>
              <p>
                <TypewriterText
                  text="Arquitectura SaaS 3D/WebXR, defensa de tesis y rol CEO/CTO & Backend."
                  speed={13}
                />
              </p>
            </div>
          </li>
          <li className="experience-log__item">
            <time className="experience-log__year mono" dateTime="2026">
              2026
            </time>
            <div className="experience-log__content">
              <h3 className="experience-log__title">Desarrollo Backend</h3>
              <p>
                <TypewriterText
                  text="APIs REST con Next.js, TypeScript y ORM, control de versiones en Git."
                  speed={13}
                />
              </p>
            </div>
          </li>
          <li className="experience-log__item">
            <time className="experience-log__year mono" dateTime="2025">
              2025
            </time>
            <div className="experience-log__content">
              <h3 className="experience-log__title">
                Gestión &amp; Liderazgo Técnico
              </h3>
              <p>
                <TypewriterText
                  text="Coordinación Scrum/Kanban, revisión de código y estándares de equipo."
                  speed={13}
                />
              </p>
            </div>
          </li>
          <li className="experience-log__item">
            <time className="experience-log__year mono" dateTime="2024">
              2024
            </time>
            <div className="experience-log__content">
              <h3 className="experience-log__title">
                Ingeniería en Informática
              </h3>
              <p>
                <TypewriterText
                  text="Mención Desarrollo de Sistemas (PEV)."
                  speed={13}
                />
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
