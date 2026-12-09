"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "./motion";

/** Fades and lifts content the first time it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds (kept from the old CSS version's API). */
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  );
}
