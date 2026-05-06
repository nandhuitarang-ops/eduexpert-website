"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactPage } from "@/lib/content";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

type Status = "idle" | "submitting" | "info";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  // TODO(client): hook to Resend / Formspree / EmailJS once provider is chosen.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => setStatus("info"), 600);
  }

  const f = contactPage.form.fields;

  return (
    <section className="py-16 md:py-24 lg:py-28 bg-[var(--color-surface-alt)] border-y border-[var(--color-border)]">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-12 lg:gap-16 lg:grid-cols-12 lg:items-start"
        >
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Send a message
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--color-fg)]">
              {contactPage.form.heading}
            </h2>
            <p className="mt-5 text-base md:text-lg text-neutral-600 leading-relaxed">
              {contactPage.form.subtext}
            </p>
            <ul className="mt-8 flex flex-col gap-3 text-sm text-neutral-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} aria-hidden className="mt-0.5 text-[var(--color-accent)]" />
                Free profile review on first call
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} aria-hidden className="mt-0.5 text-[var(--color-accent)]" />
                Response within one business day
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} aria-hidden className="mt-0.5 text-[var(--color-accent)]" />
                No spam, no obligations
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-[var(--color-border)] p-7 md:p-10 flex flex-col gap-5"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label={f.name} type="text" required autoComplete="name" />
                <Field id="email" label={f.email} type="email" required autoComplete="email" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="phone" label={f.phone} type="tel" autoComplete="tel" />
                <Field id="subject" label={f.subject} type="text" />
              </div>
              <FieldTextarea id="message" label={f.message} required />
              <div className="mt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="sm:w-auto"
                >
                  {status === "submitting" ? "Sending…" : contactPage.form.cta}
                  {status !== "submitting" && <Send size={16} aria-hidden />}
                </Button>
                {status === "info" && (
                  <p className="text-xs text-neutral-500" role="status">
                    Form backend isn't connected yet — once a provider is configured (Resend /
                    Formspree / EmailJS), submissions will land in the team's inbox.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

const inputBase =
  "h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-fg)] placeholder:text-neutral-400 transition-colors focus:border-[var(--color-fg)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2";

function Field({
  id,
  label,
  type,
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
        {label}
        {required && <span className="ml-1 text-[var(--color-accent)]">*</span>}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={inputBase}
      />
    </label>
  );
}

function FieldTextarea({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
        {label}
        {required && <span className="ml-1 text-[var(--color-accent)]">*</span>}
      </span>
      <textarea
        id={id}
        name={id}
        required={required}
        rows={5}
        className="w-full rounded-xl border border-[var(--color-border)] bg-white p-4 text-sm text-[var(--color-fg)] placeholder:text-neutral-400 transition-colors focus:border-[var(--color-fg)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 resize-none"
      />
    </label>
  );
}
