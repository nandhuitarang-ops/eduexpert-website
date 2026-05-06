"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { testimonials } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Voices"
      title={testimonials.heading}
      subtitle="Stories from students and families who've made the move with us."
    >
      {/* TODO(client): real testimonials with names, locations, and ideally photos. */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 lg:grid-cols-2"
      >
        {Array.from({ length: testimonials.placeholders }).map((_, i) => (
          <motion.figure
            key={i}
            variants={fadeUp}
            className="rounded-2xl border border-[var(--color-border)] bg-white p-7 md:p-9"
          >
            <Quote
              size={28}
              aria-hidden
              className="text-[var(--color-accent)]"
              strokeWidth={1.5}
            />
            <blockquote className="mt-5 text-lg md:text-xl leading-relaxed text-[var(--color-fg)]">
              [Testimonial copy pending from client. Once provided, this will hold a quote between
              80–160 characters that highlights the outcome the student or family experienced.]
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div
                aria-hidden
                className="size-11 rounded-full bg-neutral-200 border border-[var(--color-border)]"
              />
              <div>
                <div className="text-sm font-semibold text-[var(--color-fg)]">[Client Name]</div>
                <div className="text-xs text-neutral-500">[Destination · Programme]</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </Section>
  );
}
