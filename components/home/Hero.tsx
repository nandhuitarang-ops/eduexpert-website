"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { hero } from "@/lib/content";
import { fadeUp, heroStagger } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* decorative glow — kept minimal, not gradient-soup */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(79,70,229,0.18), rgba(79,70,229,0))",
        }}
      />
      <Container>
        <div className="grid items-center gap-12 lg:gap-16 py-16 md:py-24 lg:py-28 lg:grid-cols-12">
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]"
            >
              <span className="size-1.5 rounded-full bg-[var(--color-accent)]" />
              {hero.eyebrow}
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[var(--color-fg)] leading-[1.05]"
            >
              {hero.heading}
            </motion.h1>

            <motion.ul variants={fadeUp} className="mt-8 flex flex-col gap-3 max-w-xl">
              {hero.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-neutral-700">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    <Check size={14} strokeWidth={2.5} aria-hidden />
                  </span>
                  <span className="text-base md:text-lg">{b}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <ButtonLink href={hero.primaryCta.href} size="lg">
                {hero.primaryCta.label}
                <ArrowRight size={16} aria-hidden />
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="ghost" size="lg">
                {hero.secondaryCta.label}
              </ButtonLink>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 grid grid-cols-3 max-w-md gap-6 border-t border-[var(--color-border)] pt-8 text-sm"
            >
              {/* TODO(client): real numbers — placeholder strip while pending */}
              {[
                { k: "Countries", v: "12+" },
                { k: "Visa types", v: "5" },
                { k: "Avg response", v: "<24h" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="text-xl font-semibold text-[var(--color-fg)]">{s.v}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-neutral-500">
                    {s.k}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* TODO(client): real hero photo — student/consultant in office */}
              <PlaceholderImage
                aspect="aspect-[4/5]"
                label="Photo: Hero — student / consultant"
                ariaLabel="Hero image placeholder — pending real photo from client"
                className="shadow-[var(--shadow-lift)]"
              />
              <div className="absolute -bottom-6 -left-6 hidden md:flex flex-col gap-1 rounded-2xl bg-white px-5 py-4 shadow-[var(--shadow-soft)] border border-[var(--color-border)]">
                <span className="text-xs uppercase tracking-widest text-neutral-500">
                  Trusted advisor
                </span>
                <span className="text-sm font-medium text-[var(--color-fg)]">
                  Personalised plan in 1 call
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
