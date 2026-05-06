"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { nav } from "@/lib/content";
import { business } from "@/lib/business";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          scrolled
            ? "bg-white/90 backdrop-blur border-b border-[var(--color-border)] shadow-[0_1px_2px_rgba(10,10,10,0.04)]"
            : "bg-white/0 border-b border-transparent",
        )}
      >
        <Container>
          <div className="flex h-16 md:h-20 items-center justify-between gap-6">
            <Link
              href="/"
              className="text-lg md:text-xl font-semibold tracking-tight"
              aria-label={`${business.name} home`}
            >
              {business.name}
              <span className="text-[var(--color-accent)]">.</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-[var(--color-fg)] transition-colors duration-150 rounded-full hover:bg-neutral-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${business.phones[0].tel}`}
                className="hidden xl:inline-flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-[var(--color-fg)]"
              >
                <Phone size={16} aria-hidden />
                {business.phones[0].display}
              </a>
              <ButtonLink href="/contact" size="sm">
                Book Appointment
              </ButtonLink>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-neutral-100 transition-colors"
            >
              <Menu size={22} aria-hidden />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between h-16 px-6 border-b border-[var(--color-border)]">
                <span className="text-lg font-semibold">
                  {business.name}
                  <span className="text-[var(--color-accent)]">.</span>
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-neutral-100"
                >
                  <X size={22} aria-hidden />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-1" aria-label="Mobile">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-4 text-base font-medium text-[var(--color-fg)] rounded-xl hover:bg-neutral-100 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="p-6 border-t border-[var(--color-border)] flex flex-col gap-3">
                <a
                  href={`tel:${business.phones[0].tel}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-700"
                >
                  <Phone size={16} aria-hidden />
                  {business.phones[0].display}
                </a>
                <ButtonLink href="/contact" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  Book Appointment
                </ButtonLink>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
