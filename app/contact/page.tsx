import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Receipt,
  WhatsApp,
  Instagram,
  Facebook,
} from "@/components/icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Begin a trade enquiry with Ruby Gems and Jewellery Works. Call, message on WhatsApp, or send us the details of what your counter needs.",
};

export default function ContactPage() {
  const details = [
    {
      Icon: Phone,
      label: "Phone",
      value: site.contact.phoneDisplay,
      href: site.contact.phoneHref,
    },
    {
      Icon: Mail,
      label: "Email",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    {
      Icon: MapPin,
      label: "Workshop",
      value: site.contact.addressLines.join(", "),
    },
    {
      Icon: Clock,
      label: "Trade Hours",
      value: site.contact.hours,
    },
    {
      Icon: Receipt,
      label: "GSTIN",
      value: site.contact.gst,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Begin an enquiry"
        intro="Tell us what your counter needs. We reply to every trade enquiry within one business day."
      />

      {/* ---- Form + details ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-maroon">Trade Enquiry</p>
              <h2 className="mt-4 text-balance text-4xl text-ink">
                Tell us what you need
              </h2>
              <p className="mt-4 text-ink-soft">
                Share your requirement — a collection, a custom piece,
                quantities or timelines — and our workshop will respond with
                options and terms.
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-9">
              <ContactForm />
            </Reveal>
          </div>

          {/* Details card */}
          <aside className="lg:col-span-5">
            <Reveal delay={180}>
              <div className="rounded-2xl bg-night p-9 text-cream shadow-[0_30px_64px_-38px_rgba(20,18,16,0.6)] md:p-10">
                <h3 className="font-serif text-2xl text-cream">
                  Direct lines
                </h3>
                <div
                  className="mt-3 h-px w-12"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--color-gold), transparent)",
                  }}
                />

                <ul className="mt-7 flex flex-col gap-6">
                  {details.map(({ Icon, label, value, href }) => (
                    <li key={label} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-gold-light">
                          {label}
                        </span>
                        {href ? (
                          <a
                            href={href}
                            className="mt-1 text-sm leading-relaxed text-cream/80 transition-colors hover:text-cream"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="mt-1 text-sm leading-relaxed text-cream/80">
                            {value}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${site.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_-12px_rgba(37,211,102,0.7)]"
                >
                  <WhatsApp className="h-5 w-5" />
                  Message us on WhatsApp
                </a>

                {/* Socials */}
                <div className="mt-8 border-t border-cream/10 pt-7">
                  <p className="text-[0.66rem] font-medium uppercase tracking-[0.2em] text-gold-light">
                    Follow our craft
                  </p>
                  <div className="mt-4 flex gap-3">
                    {[
                      {
                        label: "Instagram",
                        href: site.contact.instagramUrl,
                        Icon: Instagram,
                      },
                      {
                        label: "Facebook",
                        href: site.contact.facebookUrl,
                        Icon: Facebook,
                      },
                    ].map(({ label, href, Icon }) => (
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
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ---- Map ---- */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="Find Us"
              title="Visit our workshop"
              intro="Trade visitors are welcome by appointment. Please call ahead so we can receive you properly."
            />
          </Reveal>
          <Reveal className="mt-14">
            <GoogleMap />
          </Reveal>
        </div>
      </section>
    </>
  );
}
