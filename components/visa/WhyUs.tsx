"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { visaPage } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function WhyUs() {
  return (
    <Section
      eyebrow="Why us"
      title={visaPage.whyUs.heading}
      subtitle="The difference between a visa application that passes the first time and one that doesn't is rarely the documents — it's the discipline behind them."
      alt
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {visaPage.whyUs.items.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            className="rounded-2xl border border-[var(--color-border)] bg-white p-6 md:p-7"
          >
            <div className="mb-5 inline-flex size-10 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
              <Sparkles size={18} aria-hidden />
            </div>
            <h3 className="text-base md:text-lg font-semibold text-[var(--color-fg)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{item.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
