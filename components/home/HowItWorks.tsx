"use client";

import { motion } from "framer-motion";
import { Compass, Building2, FileText, BadgeCheck } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { howItWorks } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const icons = [Compass, Building2, FileText, BadgeCheck];

export function HowItWorks() {
  return (
    <Section eyebrow="Process" title={howItWorks.heading} subtitle={howItWorks.subtext}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        {/* connecting dashed line on lg+, decorative */}
        <div
          aria-hidden
          className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-px border-t border-dashed border-neutral-300"
        />
        {howItWorks.steps.map((step, i) => {
          const Icon = icons[i];
          return (
            <motion.div key={step.title} variants={fadeUp} className="relative">
              <div className="relative z-10 flex size-[72px] items-center justify-center rounded-2xl bg-white border border-[var(--color-border)] shadow-[var(--shadow-soft)]">
                <Icon size={26} aria-hidden className="text-[var(--color-accent)]" />
                <span className="absolute -top-2 -right-2 inline-flex size-7 items-center justify-center rounded-full bg-[var(--color-fg)] text-[10px] font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-base md:text-lg font-semibold text-[var(--color-fg)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{step.body}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
