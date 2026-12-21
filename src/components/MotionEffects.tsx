"use client";

import {
  motion,
  useInView,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import useReducedMotionPreference from "./useReducedMotionPreference";

const revealVariants = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    y: "14%",
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const groupVariants = {
  hidden: { transition: { staggerChildren: 0.08 } },
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function TextReveal({
  children,
  trigger = "view",
}: {
  children: ReactNode;
  trigger?: "load" | "view";
}) {
  const reducedMotion = useReducedMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (inView) setHasEntered(true);
  }, [inView]);

  return (
    <span className="text-mask" ref={ref}>
      <motion.span
        className="text-mask__inner"
        variants={revealVariants}
        initial={reducedMotion ? false : "hidden"}
        animate={
          reducedMotion || trigger === "load"
            ? "visible"
            : inView
              ? "visible"
              : hasEntered
                ? "exit"
                : "hidden"
        }
      >
        {children}
      </motion.span>
    </span>
  );
}

export function DecodeText({ text }: { text: string }) {
  const reducedMotion = useReducedMotionPreference();
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);

  const decode = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (reducedMotion) {
      setDisplay(text);
      return;
    }

    const duration = 240;
    const interval = 30;
    const startedAt = performance.now();
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_";

    intervalRef.current = window.setInterval(() => {
      const progress = Math.min((performance.now() - startedAt) / duration, 1);
      const revealed = Math.floor(progress * text.length);
      const next = Array.from(text, (character, index) => {
        if (character === " " || index < revealed || progress === 1) {
          return character;
        }
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }).join("");

      setDisplay(next);
      if (progress === 1 && intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, interval);
  }, [reducedMotion, text]);

  useEffect(() => {
    if (!reducedMotion) decode();
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, [decode, reducedMotion]);

  return (
    <span
      className="mono"
      aria-label={text}
      onMouseEnter={decode}
      onFocus={decode}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export function SectionDivider() {
  const reducedMotion = useReducedMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="section-divider"
      aria-hidden="true"
      initial={reducedMotion ? false : "hidden"}
      animate={reducedMotion ? "visible" : inView ? "visible" : "hidden"}
      variants={{
        hidden: { scaleX: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        visible: { scaleX: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      }}
    />
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      className={className}
      variants={groupVariants}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={{ once: true, amount: "some" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      className={className}
      variants={reducedMotion ? undefined : itemVariants}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
