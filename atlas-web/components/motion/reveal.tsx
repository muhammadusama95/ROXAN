"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Reveal — subtle fade + rise as a section enters the viewport, once.
 * Honors prefers-reduced-motion (renders final state, no movement).
 * design/07-motion.md: functional attention-guidance, not decoration.
 */
const variants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const MOTION = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
} as const;

type RevealTag = keyof typeof MOTION;

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = MOTION[as];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}
