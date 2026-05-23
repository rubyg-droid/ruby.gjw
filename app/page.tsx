import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CollectionCard from "@/components/CollectionCard";
import ServiceCard from "@/components/ServiceCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsBar from "@/components/StatsBar";
import InstagramFeed from "@/components/InstagramFeed";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import Ornament from "@/components/Ornament";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* ---- Brand statement + headline stats ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-maroon">Our House</p>
            <p className="mt-7 text-balance font-serif text-[1.7rem] leading-snug text-ink md:text-[2.15rem]">
              {site.brandStatement}
            </p>
            <Ornament className="mx-auto mt-9 text-gold" />
          </Reveal>
          <Reveal className="mt-16 md:mt-20">
            <StatsBar tone="light" />
          </Reveal>
        </div>
      </section>

      {/* ---- Featured collections ---- */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="Collections"
              title="Gold jewellery, by category"
              intro="From everyday gold to ceremonial bridal work — explore the categories our workshop manufactures for the trade."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.collections.slice(0, 6).map((collection, i) => (
              <Reveal key={collection.slug} delay={(i % 3) * 110}>
                <CollectionCard collection={collection} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/collections" variant="outlineDark">
              View All Collections
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ---- Why choose us ---- */}
      <section className="bg-night py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              tone="light"
              index="02"
              eyebrow="Why Ruby Gems"
              title="Built on a goldsmith's reputation"
              intro="Retailers return to the same manufacturer for one reason — a consistency they can stake their own name on."
            />
          </Reveal>
          <Reveal className="mt-14">
            <WhyChooseUs />
          </Reveal>
        </div>
      </section>

      {/* ---- Services preview ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="What We Do"
              title="Manufacturing, end to end"
              intro="Design, casting, setting, finishing and hallmarking — every stage handled under one roof."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {site.services.slice(0, 3).map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 110}>
                <ServiceCard service={service} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/services" variant="outlineDark">
              Explore All Services
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ---- Instagram ---- */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              eyebrow="On Instagram"
              title="Follow our craft"
              intro={`See new pieces as they leave the workshop — @${site.contact.instagramHandle}`}
            />
          </Reveal>
          <Reveal className="mt-14">
            <InstagramFeed />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
