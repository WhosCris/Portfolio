import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { DecodeText, SectionDivider, StaggerGroup, StaggerItem, TextReveal } from "./MotionEffects";
import TypewriterText from "./TypewriterText";

export default function Projects() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="proyectos" className="section-compact">
      <div className="section__head">
        <h2>
          <TextReveal>
            <TypewriterText text="Proyectos destacados" speed={30} />
          </TextReveal>
        </h2>
        <span className="section__counter"><DecodeText text={`[ 01 / ${total} ]`} /></span>
      </div>
      <SectionDivider />
      <StaggerGroup className="stack-v">
        {projects.map((p) => (
          <StaggerItem key={p.slug}>
            <ProjectCard project={p} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
