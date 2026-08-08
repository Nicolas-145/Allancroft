import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in seconds (use the card index for grids). */
  delay?: number;
  /** Render element. Defaults to a div. */
  as?: "div" | "li" | "section";
  className?: string;
};

/**
 * Scroll-reveal wrapper: fade + 16px slide-up the first time it enters view.
 * Honors prefers-reduced-motion by rendering its children statically.
 */
export default function Reveal({ children, delay = 0, as = "div", className }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
