import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { Instagram, WhatsApp, Facebook, MapPin, Phone, Mail } from "./icons";

/* ============================================================
   Footer — dark, with brand, navigation, collections and
   contact details.
   ============================================================ */

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: "Instagram", href: site.contact.instagramUrl, Icon: Instagram },
    {
      label: "WhatsApp",
      href: `https://wa.me/${site.contact.whatsappNumber}`,
      Icon: WhatsApp,
    },
    { label: "Facebook", href: site.contact.facebookUrl, Icon: Facebook },
  ];

  return (
    <footer className="relative overflow-hidden bg-night text-cream">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(184,144,47,0.6), transparent)",
        }}
      />

      <div className="container-luxe grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo.svg"
              alt=""
              width={394}
              height={380}
              className="h-16 w-auto"
            />
            <span className="leading-tight">
              <span className="block font-serif text-3xl">Ruby Gems &amp;</span>
              <span className="mt-1 block text-xs font-medium uppercase tracking-[0.3em] text-gold">
                Jewellery Works
              </span>
            </span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
            Wholesale manufacturers of hallmarked gold jewellery — heritage
            craftsmanship supplied to retailers and wholesalers, the way it
            has always been done.
          </p>
          <div className="mt-7 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center border border-cream/15 text-cream/70 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-night"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <nav className="lg:col-span-2" aria-label="Footer">
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-gold">
            Explore
          </h3>
          <ul className="mt-5 flex flex-col gap-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline text-sm text-cream/65 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Collections */}
        <div className="lg:col-span-3">
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-gold">
            Collections
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            {site.collections.map((c) => (
              <li key={c.slug}>
                <Link
                  href="/collections"
                  className="link-underline text-sm text-cream/65 transition-colors hover:text-cream"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit us */}
        <div className="lg:col-span-3">
          <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-gold">
            Visit Us
          </h3>
          <address className="mt-5 flex flex-col gap-4 text-sm not-italic text-cream/65">
            <span className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span>
                {site.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </span>
            <a
              href={site.contact.phoneHref}
              className="flex items-center gap-3 transition-colors hover:text-cream"
            >
              <Phone className="h-5 w-5 shrink-0 text-gold" />
              {site.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex items-center gap-3 break-all transition-colors hover:text-cream"
            >
              <Mail className="h-5 w-5 shrink-0 text-gold" />
              {site.contact.email}
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="container-luxe flex flex-col gap-3 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="tracking-[0.14em] uppercase">
            GSTIN: {site.contact.gst} · BIS-Hallmarked Gold Jewellery Manufacturers
          </p>
        </div>
      </div>
    </footer>
  );
}
