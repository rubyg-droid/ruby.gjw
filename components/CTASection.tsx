import { site } from "@/content/site";
import Button from "./Button";
import Ornament from "./Ornament";
import Reveal from "./Reveal";
import { WhatsApp } from "./icons";

/* ============================================================
   CTASection — closing call-to-action band, reused across pages.
   ============================================================ */

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-night text-cream">
      {/* warm glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 50% 100%, rgba(184,144,47,0.24), transparent 70%)",
        }}
      />
      {/* hairline frame */}
      <div
        className="pointer-events-none absolute inset-4 border border-gold/15 sm:inset-6"
        aria-hidden="true"
      />

      <div className="container-luxe relative py-24 text-center md:py-32">
        <Reveal>
          <Ornament className="mx-auto text-gold" />
          <p className="eyebrow mt-8 text-gold-light">{site.cta.eyebrow}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-balance text-4xl text-cream md:text-[3rem]">
            {site.cta.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-cream/65">
            {site.cta.text}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="gold">
              Make an Enquiry
            </Button>
            <Button
              href={`https://wa.me/${site.contact.whatsappNumber}`}
              variant="outlineLight"
              arrow={false}
            >
              <span className="inline-flex items-center gap-2">
                <WhatsApp className="h-4 w-4" />
                WhatsApp Us
              </span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
