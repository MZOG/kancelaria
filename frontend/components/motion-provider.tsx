"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Honors the system "reduce motion" setting: no movement, opacity only. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
