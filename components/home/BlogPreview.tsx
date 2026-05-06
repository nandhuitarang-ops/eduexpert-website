"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { blog } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function BlogPreview() {
  return (
    <Section
      eyebrow="Insights"
      title={blog.heading}
      subtitle="Practical reads on visas, applications, and life abroad."
    >
      {/* TODO(client): real post data — wire up to MDX/CMS. Titles below are real per .md §5. */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid gap-6 md:gap-8 md:grid-cols-3"
      >
        {blog.posts.map((p) => (
          <motion.article
            key={p.slug}
            variants={fadeUp}
            className="group rounded-2xl bg-white border border-[var(--color-border)] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-fg)] hover:shadow-[var(--shadow-lift)]"
          >
            <Link href={`/blog/${p.slug}`} className="block">
              <PlaceholderImage
                aspect="aspect-[16/10]"
                label="Cover image"
                ariaLabel={`Cover for ${p.title}`}
                rounded={false}
              />
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-neutral-500 uppercase tracking-widest">
                  <span className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-1 text-[10px] text-[var(--color-accent)] font-semibold">
                    {p.category}
                  </span>
                  <span>{p.date}</span>
                </div>
                <h3 className="mt-4 text-base md:text-lg font-semibold text-[var(--color-fg)] leading-snug">
                  {p.title}
                </h3>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-fg)]">
                  Read more
                  <ArrowRight
                    size={14}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
