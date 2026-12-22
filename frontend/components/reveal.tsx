"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const tags = {
  div: motion.div,
  li: motion.li,
} as const;

type RevealProps = {
  children: ReactNode;
  as?: keyof typeof tags;
  className?: string;
  /** Seconds. Use small steps (0.08) for items in a row. */
  delay?: number;
};

/**
 * Fades content up when it scrolls into view, once.
 * Not for the hero: content above the fold uses the CSS `.enter` class,
 * so it is visible before JavaScript loads.
 */
export function Reveal({ children, as = "div", className, delay = 0 }: RevealProps) {
  const Tag = tags[as];
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  );
}
