import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wholesale supply, custom and bespoke manufacturing, bulk production, private label and repair — gold jewellery manufacturing services for the trade.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Manufacturing services"
        intro="From a single bespoke commission to a full festival-season production run — our workshop is built for the jewellery trade."
      />

      {/* ---- Services grid ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="What We Offer"
              title="Five ways we serve the trade"
              intro="Whatever shape your requirement takes, it is handled by the same master goldsmiths, under one roof."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 110}>
                <ServiceCard service={service} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Process ---- */}
      <section className="bg-night py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="How We Work"
              title="From enquiry to delivery"
              intro="A clear, four-step path — so you always know where your order stands."
            />
          </Reveal>
          <div className="mt-16 grid border-l border-t border-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {site.process.map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) * 90} className="h-full">
                <div className="flex h-full flex-col border-b border-r border-cream/10 p-8">
                  <span className="font-serif text-6xl leading-none text-gold/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
