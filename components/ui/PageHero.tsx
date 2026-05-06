"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import { fadeUp, heroStagger } from "@/lib/motion";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
};

export function PageHero({ eyebrow, title, description, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-surface-alt)] border-b border-[var(--color-border)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(79,70,229,0.14), rgba(79,70,229,0))",
        }}
      />
      <Container>
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="relative py-16 md:py-24 lg:py-28 max-w-3xl"
        >
          {crumbs && crumbs.length > 0 && (
            <motion.nav
              variants={fadeUp}
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-neutral-500"
            >
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <span key={`${c.label}-${i}`} className="inline-flex items-center gap-1.5">
                    {c.href && !last ? (
                      <Link
                        href={c.href}
                        className="hover:text-[var(--color-fg)] transition-colors"
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span className={last ? "text-[var(--color-fg)]" : undefined}>
                        {c.label}
                      </span>
                    )}
                    {!last && <ChevronRight size={12} aria-hidden />}
                  </span>
                );
              })}
            </motion.nav>
          )}
          {eyebrow && (
            <motion.div
              variants={fadeUp}
              className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]"
            >
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[var(--color-fg)] leading-[1.05]"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-base md:text-lg text-[var(--color-muted)] leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
