"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { countryDetails } from "@/lib/countries";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function CountryGrid() {
  return (
    <Section
      eyebrow="Destinations"
      title="Make Your Choice for the Preferred Nation"
      subtitle="Twelve countries, twelve sets of trade-offs. Tap any to see eligible universities, programmes, and what makes that country worth the move."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {countryDetails.map((c) => (
          <motion.div key={c.slug} variants={fadeUp}>
            <Link
              href={`/country/${c.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 md:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-fg)] hover:shadow-[var(--shadow-lift)]"
            >
              <div className="flex items-center gap-4">
                <div
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-neutral-50 text-3xl"
                >
                  {c.flagEmoji}
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                    {c.code}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-[var(--color-fg)]">
                    {c.name}
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-sm md:text-base text-neutral-600 leading-relaxed flex-1">
                {c.tagline}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-fg)]">
                Explore {c.name}
                <ArrowRight
                  size={14}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
