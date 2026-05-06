"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { team } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Team() {
  return (
    <Section
      eyebrow="People"
      title={team.heading}
      subtitle="Real advisors, real experience. Profiles refresh once the team confirms their bios."
      alt
    >
      {/* TODO(client): replace with real team members — names, photos, designations. See eduexpert-rebuild.md §3 home → Team */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {Array.from({ length: team.placeholders }).map((_, i) => (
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
