"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children, useEffect, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Use to sequence items inside a group. */
  delay?: number;
  /** "mount" for above the fold content, "view" for everything else. */
  trigger?: "mount" | "view";
  /** Travel distance in px. */
  distance?: number;
  /** Set by `RevealGroup`: this wrapper is one cell of a grid, not a section. */
  dataRevealItem?: boolean;
};

/**
 * Scroll reveal primitive.
 *
 * Uses a generous 220px rootMargin and `amount: "some"` (threshold > 0) so tall
 * sections and bottom conversion blocks reveal well before entering the viewport
 * with zero blank scroll voids, plus immediate reveal on hash navigation.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  trigger = "view",
  distance = 12,
  dataRevealItem = false,
}: RevealProps) {
  const reduce = useReducedMotion();
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) {
      setForceVisible(true);
    }
    const onHash = () => setForceVisible(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const instant = Boolean(reduce) || forceVisible;

  const from = instant
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: distance };

  const shared = {
    initial: from,
    transition: instant
      ? { duration: 0 }
      : { duration: 0.42, delay: Math.min(delay, 0.2), ease: [0.16, 1, 0.3, 1] as const },
  };

  if (trigger === "mount" || instant) {
    return (
      <motion.div
        data-reveal=""
        data-reveal-item={dataRevealItem || undefined}
        className={className}
        {...shared}
        animate={{ opacity: 1, y: 0 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-reveal=""
      data-reveal-item={dataRevealItem || undefined}
      className={className}
      {...shared}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "220px 0px 220px 0px" }}
    >
      {children}
    </motion.div>
  );
}

type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  /** Seconds between each item. */
  stagger?: number;
  distance?: number;
};

export function RevealGroup({
  children,
  className,
  itemClassName,
  stagger = 0.05,
  distance = 12,
}: RevealGroupProps) {
  const reduce = useReducedMotion();
  const items = Children.toArray(children);

  return (
    <div className={className}>
      {items.map((child, i) => (
        <Reveal
          key={typeof child === "object" && child !== null && "key" in child ? child.key : i}
          className={itemClassName}
          delay={reduce ? 0 : Math.min(i * stagger, 0.2)}
          distance={distance}
          dataRevealItem
        >
          {child}
        </Reveal>
      ))}
    </div>
  );
}
