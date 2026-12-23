"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { Project } from "@/types";
import ProjectPreview from "./ProjectPreview";
import useReducedMotionPreference from "./useReducedMotionPreference";
import TypewriterText from "./TypewriterText";

type DetailMode = "architecture" | "tradeoffs";

export default function ProjectCard({ project: p }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);
  const [detailMode, setDetailMode] = useState<DetailMode>("architecture");
  const reducedMotion = useReducedMotionPreference();
  const decisionPreview = p.decisions.map((d) => d.title).join(", ");
  const detailText = useMemo(
    () =>
      p.decisions
        .map((decision) =>
          detailMode === "architecture"
            ? `- ${decision.title}: ${decision.detail}`
            : `- ${decision.detail}`,
        )
        .join("\n"),
    [detailMode, p.decisions],
  );
  const detailsId = `project-details-${p.slug}`;

  return (
    <article className="card">
      <div className="project-card__flip">
        <motion.div
          className="project-card__flipper"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 28, mass: 0.8 }
          }
        >
          <div
            className={`card__main project-card__face project-card__face--front${flipped ? " project-card__face--inactive" : ""}`}
            aria-hidden={flipped}
            inert={flipped}
          >
            <header className="card__head">
              <div className="card__heading">
                <h3>
                  <TypewriterText text={p.title} speed={30} />
                </h3>
                <span className="card-status mono" aria-hidden="true">[ 200 OK ]</span>
              </div>
              <p className="card__role">
                <TypewriterText text={p.role} speed={13} />
              </p>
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
                <dt><TypewriterText text="Problema" speed={30} /></dt>
                <dd>
                  <TypewriterText text={p.summary.problem} speed={13} />
                </dd>
              </div>
              <div>
                <dt><TypewriterText text="Solución" speed={30} /></dt>
                <dd>
                  <TypewriterText text={p.summary.solution} speed={13} />
                </dd>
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
                    <strong>
                      <TypewriterText text={d.title} speed={30} />
                    </strong>
                    <span>
                      <TypewriterText text={d.detail} speed={13} />
                    </span>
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
              <button
                className="project-card__toggle link"
                type="button"
                aria-expanded={flipped}
                aria-controls={detailsId}
                onClick={() => setFlipped(true)}
              >
                Ver detalle <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <section
            id={detailsId}
            className={`card__main project-card__face project-card__face--back${flipped ? "" : " project-card__face--inactive"}`}
            aria-label={`Detalle técnico de ${p.title}`}
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <div className="project-card__back-head">
              <div>
                <p className="project-card__eyebrow mono">DETALLE TÉCNICO</p>
                <h3>
                  <TypewriterText text={p.title} speed={30} active={flipped} />
                </h3>
                <p className="card__role">
                  <TypewriterText text={p.role} speed={13} active={flipped} />
                </p>
              </div>
              <button
                className="project-card__toggle project-card__back-toggle"
                type="button"
                aria-expanded={flipped}
                aria-controls={detailsId}
                onClick={() => setFlipped(false)}
              >
                Volver
              </button>
            </div>

            <div className="project-card__tabs" role="group" aria-label="Vista del detalle técnico">
              <button
                type="button"
                aria-pressed={detailMode === "architecture"}
                onClick={() => setDetailMode("architecture")}
              >
                Arquitectura
              </button>
              <button
                type="button"
                aria-pressed={detailMode === "tradeoffs"}
                onClick={() => setDetailMode("tradeoffs")}
              >
                Trade-offs
              </button>
            </div>

            <pre className="project-card__typed">
              <TypewriterText
                text={detailText}
                speed={13}
                active={flipped}
                eraseBeforeWrite
              />
            </pre>

            <div className="project-card__metrics">
              <span className="mono">MÉTRICAS CLAVE</span>
              <strong>No publicadas</strong>
            </div>
          </section>
        </motion.div>
      </div>

      <ProjectPreview slug={p.slug} />
    </article>
  );
}
