import Link from "next/link";
import type { Project } from "@/types";

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card">
      <header className="card__head">
        <h3>{p.title}</h3>
        <p className="mono muted">{p.role}</p>
      </header>

      <ul className="badges" aria-label="Tecnologías">
        {p.stack.map((t) => (
          <li key={t} className="mono badge">{t}</li>
        ))}
      </ul>

      <dl className="ps">
        <div><dt>Problema</dt><dd>{p.summary.problem}</dd></div>
        <div><dt>Solución</dt><dd>{p.summary.solution}</dd></div>
      </dl>

      <details className="decisions">
        <summary className="mono">Decisiones de arquitectura</summary>
        <ul>
          {p.decisions.map((d) => (
            <li key={d.title}>
              <strong>{d.title}</strong>
              <span>{d.detail}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="card__links">
        <Link className="link mono" href={`/proyectos/${p.slug}`}>Ver caso completo</Link>
        {p.url && (
          <a className="link mono" href={p.url} target="_blank" rel="noreferrer">
            {p.url.replace("https://", "")}
          </a>
        )}
      </div>
    </article>
  );
}
