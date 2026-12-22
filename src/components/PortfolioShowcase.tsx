"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/data/site";
import styles from "./PortfolioShowcase.module.css";

type SectionId = "projects" | "architecture" | "stack" | "contact";

type Section = {
  id: SectionId;
  label: string;
};

const SECTIONS: Section[] = [
  { id: "projects", label: "Proyectos" },
  { id: "architecture", label: "Arquitectura" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contacto" },
];

const STACK_LAYERS = [
  { label: "Backend", items: "Next.js · API Routes · Sesiones" },
  { label: "Frontend / 3D", items: "Next.js · TypeScript · WebXR · Three.js" },
  { label: "Datos", items: "MongoDB · Firebase" },
  { label: "Herramientas", items: "Git · Vercel · Optimización GLB" },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className={styles.arrowIcon}>
      <path
        d="M3.5 8H12M8.5 4.5L12 8l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PortfolioShowcase() {
  const [activeId, setActiveId] = useState<SectionId>("projects");
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();

  const activeIndex = useMemo(
    () => SECTIONS.findIndex((section) => section.id === activeId),
    [activeId],
  );

  const selectSection = useCallback((id: SectionId) => {
    setActiveId(id);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex: number | null = null;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (index + 1) % SECTIONS.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (index - 1 + SECTIONS.length) % SECTIONS.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = SECTIONS.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        selectSection(SECTIONS[nextIndex].id);
        buttonsRef.current[nextIndex]?.focus();
      }
    },
    [selectSection],
  );

  const springTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 520, damping: 38, mass: 0.7 };

  const viewTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

  return (
    <main className={styles.showcase}>
      <div className={styles.inner}>
        <header className={styles.pillHeader}>
          <nav aria-label="Secciones del portafolio" className={styles.pillNav}>
            <div className={styles.pillItems}>
              {SECTIONS.map((section, index) => {
                const isActive = section.id === activeId;

                return (
                  <button
                    key={section.id}
                    ref={(element) => {
                      buttonsRef.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="portfolio-view"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectSection(section.id)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`${styles.pillButton}${isActive ? ` ${styles.active}` : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-pill"
                        className={styles.activeIndicator}
                        transition={springTransition}
                      />
                    )}
                    <span className={`${styles.pillDot}${isActive ? ` ${styles.pillDotActive}` : ""}`} />
                    <span className={styles.pillLabel}>{section.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              aria-label={`Vista ${activeIndex + 1} de ${SECTIONS.length}`}
              className={styles.status}
            >
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className={styles.statusDivider}>/</span>
              <span>{String(SECTIONS.length).padStart(2, "0")}</span>
            </div>
          </nav>
        </header>

        <section
          id="portfolio-view"
          role="tabpanel"
          aria-label={SECTIONS[activeIndex].label}
          className={styles.view}
        >
          <AnimatePresence mode="wait" initial={false}>
            {activeId === "projects" && (
              <motion.div
                key="projects"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={viewTransition}
              >
                <article className={styles.projectCard}>
                  <div className={styles.projectCopy}>
                    <div>
                      <p className={styles.metric}>01 / PROYECTO DESTACADO</p>
                      <h1>TuCarta3D</h1>
                      <p className={styles.projectSummary}>
                        SaaS de menú interactivo 3D/WebXR para restaurantes,
                        diseñado para transformar la carta física en una experiencia visual inmersiva.
                      </p>
                    </div>
                    <div className={styles.tags}>
                      {["Next.js", "TypeScript", "MongoDB", "Firebase", "WebXR", "Vercel"].map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <div className={styles.projectActions}>
                      <a
                        href="https://tucarta3d.cl"
                        target="_blank"
                        rel="noreferrer"
                        className={styles.primaryAction}
                      >
                        Ver demo <ArrowIcon />
                      </a>
                      <a
                        href={site.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.secondaryAction}
                      >
                        GitHub
                      </a>
                    </div>
                  </div>

                  <div className={styles.projectVisual}>
                    <div className={styles.deviceScene} aria-label="Vista previa de TuCarta3D">
                      <div className={styles.deviceFrame}>
                        <div className={styles.deviceTopBar}>
                          <span>TuCarta3D</span>
                          <span>12:42</span>
                        </div>
                        <div className={styles.menuPreview}>
                          <div className={styles.dishStage}>
                            <span className={styles.dishShadow} />
                            <span className={styles.dishPlate}>
                              <span className={styles.dishFood} />
                              <span className={styles.dishLeafOne} />
                              <span className={styles.dishLeafTwo} />
                            </span>
                            <span className={styles.arBadge}>
                              <span />
                              Ver en AR
                            </span>
                          </div>
                          <div className={styles.menuInfo}>
                            <div>
                              <span className={styles.menuIndex}>PLATO 03</span>
                              <h3>Risotto artesanal</h3>
                            </div>
                            <strong>$14.900</strong>
                          </div>
                        </div>
                        <div className={styles.deviceMetrics}>
                          <span>WEBXR</span>
                          <span>GLB</span>
                          <span>3.2 MB</span>
                        </div>
                      </div>

                      <div className={styles.qrCard}>
                        <span className={styles.qrLabel}>ESCANEAR CARTA</span>
                        <svg
                          aria-label="Código QR de demostración"
                          viewBox="0 0 72 72"
                          className={styles.qrCode}
                        >
                          <rect width="72" height="72" rx="5" fill="#f4f4f5" />
                          <rect x="7" y="7" width="18" height="18" rx="2" fill="#111114" />
                          <rect x="11" y="11" width="10" height="10" rx="1" fill="#f4f4f5" />
                          <rect x="47" y="7" width="18" height="18" rx="2" fill="#111114" />
                          <rect x="51" y="11" width="10" height="10" rx="1" fill="#f4f4f5" />
                          <rect x="7" y="47" width="18" height="18" rx="2" fill="#111114" />
                          <rect x="11" y="51" width="10" height="10" rx="1" fill="#f4f4f5" />
                          <rect x="29" y="7" width="6" height="6" fill="#111114" />
                          <rect x="37" y="17" width="6" height="6" fill="#111114" />
                          <rect x="29" y="29" width="6" height="6" fill="#111114" />
                          <rect x="41" y="29" width="6" height="6" fill="#111114" />
                          <rect x="53" y="29" width="12" height="6" fill="#111114" />
                          <rect x="29" y="41" width="12" height="6" fill="#111114" />
                          <rect x="47" y="41" width="6" height="6" fill="#111114" />
                          <rect x="59" y="47" width="6" height="6" fill="#111114" />
                          <rect x="47" y="53" width="6" height="12" fill="#111114" />
                          <rect x="35" y="59" width="6" height="6" fill="#111114" />
                          <rect x="29" y="53" width="6" height="6" fill="#111114" />
                        </svg>
                      </div>
                    </div>
                    <div className={styles.visualFooter}>
                      <span>3D / WEBXR</span>
                      <span className={styles.activeStatus}>
                        ACTIVO
                        <span />
                      </span>
                    </div>
                  </div>
                </article>
              </motion.div>
            )}

            {activeId === "architecture" && (
              <motion.div
                key="architecture"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={viewTransition}
              >
                <article className={styles.architectureCard}>
                  <p className={styles.metric}>02 / ARQUITECTURA</p>
                  <h2>Monolito modular optimizado para contenido 3D.</h2>
                  <div className={styles.architectureGrid}>
                    {[
                      ["01", "Fullstack monorepo", "Next.js como capa unificada"],
                      ["02", "Sesiones anónimas", "Acceso ligero sin fricción"],
                      ["03", "Modelos .glb", "Carga optimizada y deploy en Vercel"],
                    ].map(([index, title, description]) => (
                      <div key={index} className={styles.architectureItem}>
                        <span>{index}</span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </motion.div>
            )}

            {activeId === "stack" && (
              <motion.div
                key="stack"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={viewTransition}
              >
                <article className={styles.stackCard}>
                  <p className={styles.metric}>03 / STACK</p>
                  <h2>Capas técnicas</h2>
                  <div className={styles.stackList}>
                    {STACK_LAYERS.map((layer, index) => (
                      <div key={layer.label} className={styles.stackRow}>
                        <div>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <h3>{layer.label}</h3>
                        </div>
                        <p>{layer.items}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </motion.div>
            )}

            {activeId === "contact" && (
              <motion.div
                key="contact"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={viewTransition}
              >
                <article className={styles.contactCard}>
                  <div>
                    <p className={styles.metric}>04 / CONTACTO</p>
                    <h2>Disponibilidad y enlaces</h2>
                  </div>
                  <div className={styles.contactFooter}>
                    <div className={styles.availability}>
                      <span />
                      {site.status}
                    </div>
                    <div className={styles.contactLinks}>
                      <a href={site.socials.github} target="_blank" rel="noreferrer">
                        GitHub <ArrowIcon />
                      </a>
                      <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn <ArrowIcon />
                      </a>
                      <a href={`mailto:${site.email}`}>
                        Email <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </article>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}
