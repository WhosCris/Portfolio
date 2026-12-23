"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./WelcomeIntro.module.css";

const SESSION_KEY = "portfolio-welcome-intro-seen";
const VISIBLE_DURATION = 820;

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch (error) {
      console.warn("Welcome intro skipped because sessionStorage is unavailable.", error);
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), VISIBLE_DURATION);
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVisible(false);
    };
    const dismissForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setVisible(false);
    };

    window.addEventListener("keydown", dismissOnEscape);
    reducedMotion.addEventListener("change", dismissForReducedMotion);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", dismissOnEscape);
      reducedMotion.removeEventListener("change", dismissForReducedMotion);
    };
  }, []);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.button
          type="button"
          className={styles.overlay}
          aria-label="Omitir introducción"
          onClick={() => setVisible(false)}
          initial={{ opacity: 0, y: 7, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 1.01 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.content}>
            <span className={styles.name}>Cris</span>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              status: 200 OK
            </span>
            <motion.span
              className={styles.scanline}
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.28, delay: 0.08, ease: "easeOut" }}
            />
          </span>
          <span className={styles.skip}>CLICK O ESC PARA OMITIR</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
