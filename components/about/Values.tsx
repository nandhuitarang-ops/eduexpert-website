"use client";

import { motion } from "framer-motion";
import { HeartHandshake, FileCheck2, Infinity as InfinityIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { aboutPage } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const icons = [HeartHandshake, FileCheck2, InfinityIcon];

export function Values() {
  return (
    <Section
      eyebrow="What we believe"
      title="The principles behind every case we take"
      subtitle="Three commitments that guide every conversation, every form, and every send-off."
      alt
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 md:grid-cols-3"
      >
        {aboutPage.values.map((v, i) => {
          const Icon = icons[i];
          return (
            <motion.div
              key={v.title}
              variants={fadeUp}
              className="rounded-2xl border border-[var(--color-border)] bg-white p-7 md:p-8"
            >
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                <Icon size={22} aria-hidden />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-[var(--color-fg)]">
                {v.title}
              </h3>
              <p className="mt-3 text-sm md:text-base text-neutral-600 leading-relaxed">
                {v.body}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
