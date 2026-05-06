"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { faq } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      eyebrow="FAQ"
      title={faq.heading}
      subtitle="Quick answers to the things people ask us most. Anything we didn't cover? Get in touch."
      alt
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto max-w-3xl"
      >
        <ul className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-white">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.li key={item.q} variants={fadeUp}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-5 md:px-7 py-5 md:py-6 text-left cursor-pointer"
                >
                  <span className="text-base md:text-lg font-medium text-[var(--color-fg)]">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 inline-flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] transition-all duration-200",
                      isOpen
                        ? "bg-[var(--color-fg)] text-white border-[var(--color-fg)]"
                        : "bg-white text-neutral-700",
                    )}
                  >
                    <ChevronDown
                      size={16}
                      aria-hidden
                      className={cn(
                        "transition-transform duration-200",
                        isOpen ? "rotate-180" : "rotate-0",
                      )}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-7 pb-6 -mt-1 text-sm md:text-base text-neutral-600 leading-relaxed">
                        {/* TODO(client): replace placeholder answers with verified copy. */}
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </Section>
  );
}
