"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import wordmark from "@/assets/wordmark.png";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/85 backdrop-blur-md transition-shadow ${
        scrolled || open ? "shadow-[0_1px_0_0_var(--color-ink-100)]" : ""
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-[4.5rem]">
        <a href="#top" className="shrink-0" aria-label="Hyatt Services — home">
          <Image src={wordmark} alt="Hyatt Services" className="h-9 w-auto sm:h-10" preload />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-ink-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-ink-100 sm:inline-flex"
          >
            <Phone className="size-4 text-glass-700" aria-hidden />
            {site.phone}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800 sm:inline-flex"
          >
            Request a quote
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink-900 hover:bg-ink-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink-100 lg:hidden">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-ink-800 hover:bg-paper"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ink-900 px-5 py-3 text-center text-base font-semibold text-white"
            >
              Request a quote
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
