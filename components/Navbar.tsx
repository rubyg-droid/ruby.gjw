"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Gem, Menu, Close, Phone, WhatsApp, Mail } from "./icons";

/* ============================================================
   Navbar — fixed, transparent over the (dark) hero, turning to
   a frosted cream bar on scroll. Collapses to a full-screen
   overlay menu on mobile.
   ============================================================ */

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Text is dark once the cream bar appears; light over the hero.
  const dark = scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-gold/15 bg-cream/95 shadow-[0_10px_34px_-18px_rgba(20,18,16,0.4)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="container-luxe flex h-20 items-center justify-between"
        aria-label="Primary"
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${site.shortName} — home`}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-500 ${
              dark ? "border-gold/40" : "border-gold-pale/40"
            }`}
          >
            <Gem className="h-5 w-5 text-gold" />
          </span>
          <span className="leading-none">
            <span
              className={`block font-serif text-xl tracking-tight transition-colors duration-500 ${
                dark ? "text-ink" : "text-cream"
              }`}
            >
              Ruby Gems
            </span>
            <span className="mt-1 block text-[0.55rem] font-medium uppercase tracking-[0.32em] text-gold">
              Jewellery Works
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`link-underline text-[0.8rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                  dark
                    ? "text-ink/75 hover:text-ink"
                    : "text-cream/85 hover:text-cream"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link href="/contact" className="btn btn-gold hidden lg:inline-flex">
          <span>Enquire</span>
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`-mr-1 p-1 transition-colors lg:hidden ${
            dark ? "text-ink" : "text-cream"
          }`}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-50 bg-night transition-opacity duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        {/* atmospheric glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 12%, rgba(184,144,47,0.22), transparent 60%)",
          }}
        />

        <div className="container-luxe relative flex h-20 items-center justify-between">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-gold/40">
              <Gem className="h-5 w-5 text-gold" />
            </span>
            <span className="font-serif text-xl text-cream">Ruby Gems</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="-mr-1 p-1 text-cream"
            aria-label="Close menu"
          >
            <Close className="h-7 w-7" />
          </button>
        </div>

        <nav
          className="container-luxe relative mt-6 flex flex-col"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {site.nav.map((item, i) => (
              <li
                key={item.href}
                className="border-b border-cream/10"
                style={{
                  transition: "opacity 0.5s, transform 0.5s",
                  transitionDelay: open ? `${120 + i * 70}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateY(0)" : "translateY(14px)",
                }}
              >
                <Link
                  href={item.href}
                  data-active={isActive(item.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5"
                >
                  <span
                    className={`font-serif text-3xl ${
                      isActive(item.href) ? "text-gold" : "text-cream"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="eyebrow text-cream/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href={site.contact.phoneHref}
              className="flex items-center gap-3 text-cream/80"
            >
              <Phone className="h-5 w-5 text-gold" />
              <span className="text-sm tracking-wide">
                {site.contact.phoneDisplay}
              </span>
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex items-center gap-3 text-cream/80"
            >
              <Mail className="h-5 w-5 text-gold" />
              <span className="text-sm tracking-wide">
                {site.contact.email}
              </span>
            </a>
            <a
              href={`https://wa.me/${site.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-fit items-center gap-3 border border-gold px-6 py-3 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-gold"
            >
              <WhatsApp className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
