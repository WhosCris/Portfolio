"use client";

import { useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import useReducedMotionPreference from "./useReducedMotionPreference";
import styles from "./TypewriterText.module.css";

type TypewriterTextProps = {
  text: string;
  speed?: number;
  active?: boolean;
  eraseBeforeWrite?: boolean;
};

export default function TypewriterText({
  text,
  speed = 14,
  active = true,
  eraseBeforeWrite = false,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const currentTextRef = useRef("");
  const [displayedText, setDisplayedText] = useState("");
  const inView = useInView(ref, { once: true, amount: "some" });
  const reducedMotion = useReducedMotionPreference();
  const characters = useMemo(() => Array.from(text), [text]);

  useEffect(() => {
    let cancelled = false;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const updateText = (value: string) => {
      currentTextRef.current = value;
      setDisplayedText(value);
    };

    if (!active) {
      updateText("");
      return () => {
        cancelled = true;
      };
    }

    if (reducedMotion) {
      updateText(text);
      return () => {
        cancelled = true;
      };
    }

    if (!inView) return;

    const typeNext = (index: number) => {
      if (cancelled || index >= characters.length) return;
      updateText(characters.slice(0, index + 1).join(""));
      timerRef.current = window.setTimeout(() => typeNext(index + 1), speed);
    };

    const eraseNext = () => {
      if (cancelled) return;
      const current = currentTextRef.current;
      if (!current || !eraseBeforeWrite) {
        typeNext(0);
        return;
      }

      updateText(Array.from(current).slice(0, -1).join(""));
      timerRef.current = window.setTimeout(eraseNext, 4);
    };

    eraseNext();

    return () => {
      cancelled = true;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [active, characters, eraseBeforeWrite, inView, reducedMotion, speed, text]);

  const isTyping =
    active && inView && !reducedMotion && displayedText !== text;

  return (
    <span className={styles.typewriter} ref={ref}>
      <span className={styles.reserved} aria-hidden="true">
        {text}
      </span>
      <span className={styles.output} aria-hidden="true">
        {displayedText}
        {isTyping && <span className={styles.cursor} />}
      </span>
      <span className={styles.srOnly}>{text}</span>
    </span>
  );
}
