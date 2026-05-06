"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { countries } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Countries() {
  // TODO(client): confirm coverage per continent — only Europe is real for now.
  const [active, setActive] = useState("Europe");

  return (
    <Section
      eyebrow="Destinations"
      title={countries.heading}
      subtitle={countries.subtext}
    >
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {countries.tabs.map((t) => {
          const enabled = t === "Europe";
          const isActive = active === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => enabled && setActive(t)}
              disabled={!enabled}
              aria-pressed={isActive}
              className={cn(
                "h-9 px-4 rounded-full text-sm font-medium transition-colors duration-150 border",
                isActive
                  ? "bg-[var(--color-fg)] text-white border-[var(--color-fg)]"
                  : enabled
                    ? "bg-white text-neutral-700 border-[var(--color-border)] hover:border-[var(--color-fg)]"
                    : "bg-white text-neutral-400 border-[var(--color-border)] cursor-not-allowed",
              )}
            >
              {t}
              {!enabled && <span className="ml-1.5 text-[10px] uppercase tracking-widest">soon</span>}
            </button>
          );
        })}
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
      >
        {countries.list.map((c) => (
          <motion.div key={c.slug} variants={fadeUp}>
            <Link
              href={`/country/${c.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-fg)] hover:shadow-[var(--shadow-soft)]"
            >
              <div
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-neutral-100 border border-[var(--color-border)]"
              >
                <span className="text-xs font-semibold tracking-widest text-neutral-500">
                  {c.code}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm md:text-base font-medium text-[var(--color-fg)] truncate">
                  {c.name}
                </div>
                <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-neutral-500 group-hover:text-[var(--color-accent)] transition-colors">
                  View <ArrowRight size={11} aria-hidden />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
