"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { newsletter } from "@/lib/content";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "info">("idle");

  // TODO(client): hook to Mailchimp / Resend / Formspree once provider is chosen.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("info");
  }

  return (
    <section className="bg-[var(--color-fg)] text-white">
      <Container>
        <FadeIn className="py-16 md:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-neutral-400">
              <Mail size={14} aria-hidden /> Newsletter
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight">
              {newsletter.heading}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
            aria-label="Subscribe to newsletter"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={newsletter.placeholder}
                className="flex-1 h-12 rounded-full bg-white/10 border border-white/15 px-5 text-sm text-white placeholder:text-neutral-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 focus:ring-offset-[var(--color-fg)]"
              />
              <Button type="submit" size="lg" className="sm:w-auto">
                {newsletter.cta}
              </Button>
            </div>
            {status === "info" && (
              <p className="text-xs text-neutral-300" role="status">
                Newsletter backend not yet connected — once a provider is configured (Resend /
                Mailchimp / Formspree), {email || "your email"} will be subscribed.
              </p>
            )}
            <p className="text-xs text-neutral-400">
              We respect your inbox — unsubscribe anytime.
            </p>
          </form>
        </FadeIn>
      </Container>
    </section>
  );
}
