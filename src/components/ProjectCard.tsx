import Link from "next/link";
import type { Project } from "@/types";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project: p }: { project: Project }) {
  const decisionPreview = p.decisions.map((d) => d.title).join(", ");

  return (
    <article className="card">
      <div className="card__main">
        <header className="card__head">
          <div className="card__heading">
            <h3>{p.title}</h3>
            <span className="card-status mono" aria-hidden="true">[ 200 OK ]</span>
          </div>
          <p className="card__role">{p.role}</p>
        </header>

        <ul className="badges" aria-label="Tecnologías">
          {p.stack.map((t) => (
            <li key={t} className="badge">
              {t}
            </li>
          ))}
        </ul>

        <dl className="ps">
          <div>
            <dt>Problema</dt>
            <dd>{p.summary.problem}</dd>
          </div>
          <div>
            <dt>Solución</dt>
            <dd>{p.summary.solution}</dd>
          </div>
        </dl>

        <details className="decisions">
          <summary>
            <span className="decisions__caret" aria-hidden="true">
              ▾
            </span>
            <span>Decisiones de arquitectura</span>
            <span className="decisions__preview">— {decisionPreview}</span>
          </summary>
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
          <Link className="link link--primary" href={`/proyectos/${p.slug}`}>
            Ver caso completo <span className="link-arrow" aria-hidden="true">→</span>
          </Link>
          {p.url && (
            <a
              className="link mono"
              href={p.url}
              target="_blank"
              rel="noreferrer"
            >
              {p.url.replace("https://", "")}
            </a>
          )}
        </div>
      </div>

      <ProjectPreview slug={p.slug} />
    </article>
  );
}
