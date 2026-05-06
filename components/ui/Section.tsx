"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/cn";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  alt?: boolean;
  className?: string;
  headerAlign?: "left" | "center";
  children: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  alt = false,
  className,
  headerAlign = "center",
  children,
}: Props) {
  const showHeader = eyebrow || title || subtitle;
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 lg:py-32",
        alt ? "bg-[var(--color-surface-alt)]" : "bg-[var(--color-surface)]",
        className,
      )}
    >
      <Container>
        {showHeader && (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className={cn(
              "mb-12 md:mb-16 max-w-3xl",
              headerAlign === "center" ? "mx-auto text-center" : "",
            )}
          >
            {eyebrow && (
              <motion.div
                variants={fadeUp}
                className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]"
              >
                {eyebrow}
              </motion.div>
            )}
            {title && (
              <motion.h2
                variants={fadeUp}
                className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--color-fg)]"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                variants={fadeUp}
                className="mt-5 text-base md:text-lg text-[var(--color-muted)] leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
          </motion.div>
        )}
        {children}
      </Container>
    </section>
  );
}
