import { site } from "@/data/site";

export default function About() {
  return (
    <section id="experiencia" className="section container narrow">
      <h2>Sobre mí</h2>
      {site.about.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </section>
  );
}
