"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function useReducedMotionPreference() {
  const preference = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated && preference === true;
}
