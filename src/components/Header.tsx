"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site, nav } from "@/data/site";
import useReducedMotionPreference from "./useReducedMotionPreference";

type HeaderPhase =
  | "idle"
  | "deleteTerminal"
  | "typeTerminal"
  | "terminalPause"
  | "deleteOriginal"
  | "typeOriginal";

const originalTag = `[ ${site.tag} ]`;
const terminalTag = "[ status: 200 OK — ready ]";
const terminalLabels: Record<string, string> = {
  Proyectos: "/proyectos",
  Stack: "/stack",
  Experiencia: "/exp",
  Contacto: "/ping",
};
const originalLabels = nav.map((item) => item.label);
const alternateLabels = nav.map(
  (item) => terminalLabels[item.label] ?? item.label
);

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState("/#proyectos");
  const [phase, setPhase] = useState<HeaderPhase>("idle");
  const [paused, setPaused] = useState(false);
  const [display, setDisplay] = useState({
    tag: originalTag,
    links: nav.map((item) => item.label),
  });
  const reducedMotion = useReducedMotionPreference();
  const prefersReducedMotion = useReducedMotion();
  const showingTerminal =
    phase === "typeTerminal" ||
    phase === "terminalPause" ||
    phase === "deleteOriginal";

  useEffect(() => {
    if (paused || reducedMotion) return;

    const timer = window.setTimeout(() => {
      if (phase === "idle") {
        setPhase("deleteTerminal");
        return;
      }

      if (phase === "terminalPause") {
        setPhase("deleteOriginal");
        return;
      }

      const deleting = phase === "deleteTerminal" || phase === "deleteOriginal";
      const targetTag = phase === "deleteTerminal" || phase === "typeTerminal"
        ? terminalTag
        : originalTag;
      const targetLabels = phase === "deleteTerminal" || phase === "typeTerminal"
        ? alternateLabels
        : originalLabels;
      const nextTag = deleting
        ? display.tag.slice(0, -1)
        : targetTag.slice(0, display.tag.length + 1);
      const nextLinks = display.links.map((label, index) =>
        deleting
          ? label.slice(0, -1)
          : targetLabels[index].slice(0, label.length + 1)
      );
      const complete = deleting
        ? nextTag.length === 0 && nextLinks.every((label) => label.length === 0)
        : nextTag === targetTag &&
          nextLinks.every((label, index) => label === targetLabels[index]);

      setDisplay({ tag: nextTag, links: nextLinks });
      if (complete) {
        setPhase(
          phase === "deleteTerminal"
            ? "typeTerminal"
            : phase === "deleteOriginal"
              ? "typeOriginal"
              : phase === "typeTerminal"
                ? "terminalPause"
                : "idle"
        );
      }
    }, phase === "idle" ? 4000 : phase === "terminalPause" ? 3500 : phase.startsWith("delete") ? 25 : 50);

    return () => window.clearTimeout(timer);
  }, [
    alternateLabels,
    display,
    originalLabels,
    paused,
    phase,
    reducedMotion,
  ]);

  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/proyectos") ? "/#proyectos" : "");
      return;
    }

    const ids = nav
      .map((item) => item.href.split("#")[1])
      .filter((id): id is string => Boolean(id));

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const contact = nav.find((item) => item.href.endsWith("#contacto"));
    const updateActiveAtPageEnd = () => {
      const atPageEnd =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;
      if (atPageEnd && contact) {
        setActive(contact.href);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (updateActiveAtPageEnd()) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id;
          const match = nav.find((item) => item.href.endsWith(`#${id}`));
          if (match) setActive(match.href);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    const handleScroll = () => {
      updateActiveAtPageEnd();
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveAtPageEnd();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  return (
    <header
      className="header"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container header__inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${site.name} — ${site.tag}`}
        >
          <span>{site.name}</span>
          <span className="mono tag brand-tag" aria-hidden="true">
            {Array.from(display.tag, (character, index) => {
              const statusStart = terminalTag.indexOf("200 OK");
              const readyStart = terminalTag.indexOf("ready");
              const highlighted =
                showingTerminal &&
                ((index >= statusStart && index < statusStart + "200 OK".length) ||
                  (index >= readyStart && index < readyStart + "ready".length));
              return (
                <span
                  key={index}
                  className={highlighted ? "brand-tag__accent" : undefined}
                >
                  {character}
                </span>
              );
            })}
            <span className="terminal-cursor" aria-hidden="true">█</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="nav">
          {nav.map((l, index) => (
            <Link
              key={l.href}
              href={l.href}
              className={active === l.href ? "is-active" : undefined}
              aria-label={l.label}
              onClick={() => setActive(l.href)}
            >
              {active === l.href && (
                <motion.span
                  layoutId="active-pill"
                  className="nav__active-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 520, damping: 38, mass: 0.7 }
                  }
                />
              )}
              <span className="nav__active-dot" aria-hidden="true" />
              <span className={`nav__label${showingTerminal ? " mono" : ""}`}>
                {display.links[index]}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
