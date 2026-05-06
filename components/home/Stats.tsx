"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { stats } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Stats() {
  return (
    <Section
      eyebrow="By the numbers"
      title={stats.heading}
      subtitle="A quick look at where we've helped people land — real numbers, no fluff."
      alt
    >
      {/* TODO(client): real stats. Currently showing em-dash placeholders rather than fake "00+". */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
      >
        {stats.items.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className="rounded-2xl border border-[var(--color-border)] bg-white p-6 md:p-8"
          >
            <div className="h-1 w-10 rounded-full bg-[var(--color-accent)] mb-5" />
            <div className="text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-fg)] tabular-nums">
              {s.value}
            </div>
            <div className="mt-3 text-xs md:text-sm uppercase tracking-widest text-neutral-500">
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
