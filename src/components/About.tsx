import { site } from "@/data/site";
import {
  SectionDivider,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from "./MotionEffects";

export default function About() {
  return (
    <section id="experiencia" className="about-col">
      <div className="section__head">
        <h2><TextReveal>Sobre mí / Filosofía</TextReveal></h2>
      </div>
      <SectionDivider />
      <StaggerGroup className="about-prose">
        {site.about.map((p, i) => (
          <StaggerItem className="about-entry" key={i}>
            <span className="about-entry__status mono" aria-hidden="true">
              [ active ]
            </span>
            <p>{p}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
