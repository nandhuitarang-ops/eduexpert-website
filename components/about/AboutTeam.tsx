"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { aboutPage } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

// About-page team — 8 placeholders per .md §3 PAGE 3.
// TODO(client): replace with real names, photos, designations.
export function AboutTeam() {
  return (
    <Section
      eyebrow="People"
      title="Our trusted immigration support team"
      subtitle="Advisors, counsellors, and case managers — the people who actually move your application forward."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: aboutPage.teamCount }).map((_, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="rounded-2xl border border-[var(--color-border)] bg-white overflow-hidden"
          >
            <PlaceholderImage
              aspect="aspect-square"
              label="Team photo"
              ariaLabel={`Team member ${i + 1} placeholder`}
              rounded={false}
            />
            <div className="p-5">
              <div className="text-base font-semibold text-[var(--color-fg)]">Team Member</div>
              <div className="mt-1 text-sm text-neutral-500">Designation pending</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
