"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: number;
}

export function HeroReveal({
  children,
  className = "",
  delay = 0,
  scale = 0.98,
}: HeroRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
