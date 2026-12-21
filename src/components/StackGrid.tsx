import { stack } from "@/data/stack";
import { getTechIcon } from "./TechIcons";
import { DecodeText, SectionDivider, StaggerGroup, StaggerItem, TextReveal } from "./MotionEffects";

export default function StackGrid() {
  return (
    <section id="stack" className="section-compact">
      <div className="section__head">
        <h2><TextReveal>Stack y metodología</TextReveal></h2>
        <span className="section__counter"><DecodeText text="[ 02 / 03 ]" /></span>
      </div>
      <SectionDivider />
      <StaggerGroup className="bento">
        {stack.map((g) => (
          <StaggerItem key={g.title} className="bento__cell">
            <div className="card__heading">
              <h3>{g.title}</h3>
              <span className="card-status mono" aria-hidden="true">[ active ]</span>
            </div>
            <ul className="tech-list">
              {g.items.map((item) => (
                <li key={item} className="tech-list__item">
                  <span className="tech-list__icon">{getTechIcon(item)}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
