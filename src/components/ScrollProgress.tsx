"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { Locale } from "@/lib/i18n";

export default function ScrollProgress({ locale }: { locale: Locale }) {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed inset-x-0 top-0 z-[60] h-1 ${
        locale === "fa" ? "origin-right" : "origin-left"
      } bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500`}
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
