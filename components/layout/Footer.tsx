import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { business } from "@/lib/business";
import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]">
      <Container>
        <div className="py-16 md:py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + intro */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-semibold tracking-tight">
              {business.name}
              <span className="text-[var(--color-accent)]">.</span>
            </Link>
            <p className="mt-4 text-sm text-neutral-600 leading-relaxed max-w-xs">
              Expert guidance for a seamless study abroad journey.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm text-neutral-700">
              <a
                href={`tel:${business.phones[0].tel}`}
                className="inline-flex items-center gap-2 hover:text-[var(--color-fg)]"
              >
                <Phone size={14} aria-hidden /> {business.phones[0].display}
              </a>
              <a
                href={`mailto:${business.emails[0]}`}
                className="inline-flex items-center gap-2 hover:text-[var(--color-fg)]"
              >
                <Mail size={14} aria-hidden /> {business.emails[0]}
              </a>
              <span className="inline-flex items-center gap-2 text-neutral-600">
                <Clock size={14} aria-hidden /> {business.hours}
              </span>
            </div>
          </div>

          {/* Explore */}
          <FooterColumn title="Explore">
            {footer.explore.map((l) => (
              <FooterLink key={l.href + l.label} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterColumn>

          {/* Services */}
          <FooterColumn title="Services">
            {footer.services.map((l) => (
              <FooterLink key={l.href + l.label} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterColumn>

          {/* Branches */}
          <FooterColumn title="Our Branches">
            {/* TODO(client): confirm all branch locations */}
            {footer.branches.map((b) => (
              <li
                key={b}
                className="text-sm text-neutral-700 inline-flex gap-2 items-start leading-relaxed"
              >
                <MapPin size={14} aria-hidden className="mt-1 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
            <li className="pt-2 text-xs text-neutral-500 leading-relaxed">{business.address}</li>
          </FooterColumn>
        </div>

        <div className="border-t border-[var(--color-border)] py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-neutral-500">
          <span>{business.copyright}</span>
          <span className="text-[10px] uppercase tracking-widest text-neutral-400">
            Built with care for a journey worth taking
          </span>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-5">
        {title}
      </h4>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-neutral-700 hover:text-[var(--color-fg)] transition-colors"
      >
        {children}
      </Link>
    </li>
  );
}
