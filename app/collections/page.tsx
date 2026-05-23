import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CollectionCard from "@/components/CollectionCard";
import Button from "@/components/Button";
import CTASection from "@/components/CTASection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Eight categories of hallmarked gold jewellery — necklaces, bangles, rings, chains, earrings, bridal sets, temple jewellery and pendants — manufactured for the trade.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Our gold collections"
        intro="Eight categories of hallmarked gold jewellery, manufactured for retailers and wholesalers. Every piece can be made to your specification."
      />

      {/* ---- Collections grid ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="The Portfolio"
              title="Crafted for every counter"
              intro="A portfolio drawn from an archive of over five hundred designs — traditional, temple and contemporary."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.collections.map((collection, i) => (
              <Reveal key={collection.slug} delay={(i % 3) * 110}>
                <CollectionCard collection={collection} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Bespoke callout ---- */}
      <section className="bg-night pb-24 pt-4 md:pb-32">
        <div className="container-luxe">
          <Reveal>
            <div className="flex flex-col items-center gap-7 rounded-2xl border border-gold/20 p-10 text-center shadow-[0_30px_64px_-40px_rgba(0,0,0,0.6)] md:flex-row md:justify-between md:p-12 md:text-left">
              <div>
                <p className="eyebrow text-gold-light">
                  Bespoke Manufacturing
                </p>
                <h3 className="mt-3 font-serif text-3xl text-cream">
                  Don&apos;t see exactly what you need?
                </h3>
                <p className="mt-3 max-w-xl text-cream/65">
                  We manufacture to your design, sample or specification.
                  Bring us a sketch or a reference piece and our goldsmiths
                  will take it from there.
                </p>
              </div>
              <Button href="/services" variant="outlineLight">
                Our Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
