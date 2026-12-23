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
    </section>
  );
}
