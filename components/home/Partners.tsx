"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { partners } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Partners() {
  return (
    <Section title={partners.heading}>
      {/* TODO(client): replace placeholders with real partner logos. Consider removing this section if partnerships aren't real yet. */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
      >
        {Array.from({ length: partners.count }).map((_, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="h-10 md:h-12 w-28 md:w-36 rounded-md bg-neutral-200/70 border border-neutral-200 grid place-items-center"
            aria-label={`Partner logo placeholder ${i + 1}`}
          >
            <span className="text-[10px] uppercase tracking-widest text-neutral-500">Logo</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
