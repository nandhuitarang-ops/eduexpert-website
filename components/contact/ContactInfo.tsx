"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { business } from "@/lib/business";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const mapsHref = `https://www.google.com/maps?q=${business.coords.lat},${business.coords.lng}`;

export function ContactInfo() {
  return (
    <Section
      eyebrow="Get in touch"
      title="Three ways to reach us"
      subtitle="Pick whichever's easiest. We respond fastest by phone during working hours."
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-5 md:gap-6 md:grid-cols-3"
      >
        <Card
          icon={<Phone size={22} aria-hidden />}
          title="Call us on"
          links={business.phones.map((p) => ({ label: p.display, href: `tel:${p.tel}` }))}
        />
        <Card
          icon={<Mail size={22} aria-hidden />}
          title="Email us on"
          links={business.emails.map((e) => ({ label: e, href: `mailto:${e}` }))}
        />
        <Card
          icon={<MapPin size={22} aria-hidden />}
          title="Visit us on"
          links={[{ label: business.address, href: mapsHref, external: true }]}
        />
      </motion.div>
    </Section>
  );
}

type Link = { label: string; href: string; external?: boolean };

function Card({
  icon,
  title,
  links,
}: {
  icon: React.ReactNode;
  title: string;
  links: Link[];
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="group rounded-2xl border border-[var(--color-border)] bg-white p-7 md:p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-fg)] hover:shadow-[var(--shadow-lift)]"
    >
      <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
        {icon}
      </div>
      <h3 className="text-lg md:text-xl font-semibold text-[var(--color-fg)]">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-start gap-1.5 text-sm md:text-base text-neutral-700 hover:text-[var(--color-fg)] transition-colors leading-relaxed"
            >
              <span>{l.label}</span>
              {l.external && (
                <ArrowUpRight
                  size={14}
                  aria-hidden
                  className="mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              )}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
