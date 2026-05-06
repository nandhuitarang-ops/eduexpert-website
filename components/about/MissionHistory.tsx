"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { aboutPage } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function MissionHistory() {
  const blocks = [
    { ...aboutPage.mission, label: "Mission photo" },
    { ...aboutPage.history, label: "History photo" },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-20 md:gap-28">
          {blocks.map((b, i) => (
            <motion.div
              key={b.heading}
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center"
            >
              <motion.div
                variants={fadeUp}
                className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-last" : ""}`}
              >
                {/* TODO(client): real photography for each block */}
                <PlaceholderImage
                  aspect="aspect-[4/5]"
                  label={b.label}
                  ariaLabel={`${b.heading} placeholder image`}
                  className="shadow-[var(--shadow-soft)]"
                />
              </motion.div>
              <div className="lg:col-span-7">
                <motion.div
                  variants={fadeUp}
                  className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]"
                >
                  {b.eyebrow}
                </motion.div>
                <motion.h2
                  variants={fadeUp}
                  className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--color-fg)]"
                >
                  {b.heading}
                </motion.h2>
                <motion.p
                  variants={fadeUp}
                  className="mt-6 text-base md:text-lg text-neutral-600 leading-relaxed max-w-2xl"
                >
                  {b.body}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
