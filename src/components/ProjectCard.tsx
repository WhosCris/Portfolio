"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/types";
import ProjectPreview from "./ProjectPreview";
import useReducedMotionPreference from "./useReducedMotionPreference";

type DetailMode = "architecture" | "tradeoffs";

export default function ProjectCard({ project: p }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);
  const [detailMode, setDetailMode] = useState<DetailMode>("architecture");
  const [typedText, setTypedText] = useState("");
  const timerRef = useRef<number | null>(null);
  const typedTextRef = useRef("");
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

  useEffect(() => {
    let cancelled = false;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const updateText = (value: string) => {
      typedTextRef.current = value;
      setTypedText(value);
    };

    if (!flipped) {
      updateText("");
    } else if (reducedMotion) {
      updateText(detailText);
    } else {
      const typeNext = (index: number) => {
        if (cancelled) return;
        if (index >= detailText.length) return;

        updateText(detailText.slice(0, index + 1));
        timerRef.current = window.setTimeout(() => typeNext(index + 1), 9);
      };

      const eraseNext = () => {
        if (cancelled) return;
        const current = typedTextRef.current;
        if (current.length === 0) {
          typeNext(0);
          return;
        }

        updateText(current.slice(0, -1));
        timerRef.current = window.setTimeout(eraseNext, 4);
      };

      eraseNext();
    }

    return () => {
      cancelled = true;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [detailText, flipped, reducedMotion]);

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
                <h3>{p.title}</h3>
                <p className="card__role">{p.role}</p>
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

            <pre className="project-card__typed" aria-live="polite">
              {typedText}
              {!reducedMotion && flipped && <span aria-hidden="true" className="project-card__cursor">▋</span>}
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
