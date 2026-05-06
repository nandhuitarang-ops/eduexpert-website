"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Plane,
  Briefcase,
  GraduationCap,
  Home,
  HardHat,
  ShieldCheck,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { visaPage, type VisaCardExt } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const iconMap = {
  plane: Plane,
  briefcase: Briefcase,
  graduation: GraduationCap,
  home: Home,
  hardhat: HardHat,
  shield: ShieldCheck,
} as const;

export function VisaCards() {
  return (
    <Section
      eyebrow="Visa categories"
      title="Visa types and eligibility assessment"
      subtitle="Six pathways, six profiles. Tap any card and we'll walk you through eligibility, documents, and timelines."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visaPage.cards.map((c) => (
          <Card key={c.title} card={c} />
        ))}
      </motion.div>
    </Section>
  );
}

function Card({ card }: { card: VisaCardExt }) {
  const Icon = iconMap[card.icon];
  return (
    <motion.div variants={fadeUp}>
      <Link
        href="/contact"
        className="group block h-full rounded-2xl bg-white border border-[var(--color-border)] p-6 md:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-fg)] hover:shadow-[var(--shadow-lift)]"
      >
        <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
          <Icon size={22} aria-hidden />
        </div>
        <h3 className="text-lg md:text-xl font-semibold tracking-tight text-[var(--color-fg)]">
          {card.title}
        </h3>
        <p className="mt-3 text-sm md:text-base text-neutral-600 leading-relaxed">
          {card.description}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-fg)]">
          Talk to an advisor
          <ArrowRight
            size={14}
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </Link>
    </motion.div>
  );
}
