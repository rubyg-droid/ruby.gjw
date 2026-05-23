import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import StatsBar from "@/components/StatsBar";
import Image from "next/image";
import Ornament from "@/components/Ornament";
import CTASection from "@/components/CTASection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A heritage gold jewellery manufacturing house — built generation by generation on craftsmanship the trade can trust.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A heritage cast in gold"
        intro="A manufacturing house built, generation by generation, on craftsmanship the jewellery trade can rely on."
      />

      {/* ---- Story ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/20 shadow-[0_32px_66px_-34px_rgba(20,18,16,0.62)]">
                <Image
                  src={site.images.aboutStory}
                  alt="A goldsmith at work in the Ruby Gems and Jewellery Works workshop"
                  fill
                  sizes="(min-width:1024px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              {/* established badge */}
              <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 flex-col items-center justify-center rounded-2xl border border-gold/40 bg-cream text-center shadow-[0_24px_46px_-24px_rgba(20,18,16,0.5)] lg:flex">
                <span className="font-serif text-3xl text-gold">
                  {site.foundedYear}
                </span>
                <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ink-soft">
                  Established
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Goldsmiths, generation after generation"
            />
            <div className="mt-6 space-y-5 text-ink-soft">
              {site.about.story.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-[1.05rem] leading-relaxed text-ink first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.72] first-letter:text-gold"
                      : "leading-relaxed"
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Values ---- */}
      <section className="bg-night py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading
              tone="light"
              index="01"
              eyebrow="Our Values"
              title="What we stand for"
              intro="Four principles have guided this workshop from the first bench — and they still decide how every piece is made."
            />
          </Reveal>
          <Reveal className="mt-14">
            <div className="grid border-l border-t border-cream/10 sm:grid-cols-2 lg:grid-cols-4">
              {site.about.values.map((value, i) => (
                <div
                  key={value.title}
                  className="border-b border-r border-cream/10"
                >
                  <div className="flex h-full flex-col p-8">
                    <span className="font-serif text-3xl text-gold/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl text-cream">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/60">
                      {value.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Stats ---- */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-luxe">
          <Reveal className="mx-auto mb-16 max-w-xl text-center">
            <p className="eyebrow text-maroon">By the Numbers</p>
            <h2 className="mt-4 text-balance text-4xl text-ink">
              A workshop measured in trust
            </h2>
            <Ornament className="mx-auto mt-7 text-gold" />
          </Reveal>
          <Reveal>
            <StatsBar tone="light" />
          </Reveal>
        </div>
      </section>

      {/* ---- Founder ---- */}
      <section className="bg-cream py-24 md:py-32">
        <div className="container-luxe">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Ornament className="mx-auto text-gold" />
            <blockquote className="mt-8 text-balance font-serif text-[1.7rem] italic leading-snug text-ink md:text-[2.3rem]">
              “{site.about.founder.quote}”
            </blockquote>
            <div className="mt-8 flex flex-col items-center">
              <span className="h-px w-12 bg-gold/60" />
              <p className="mt-4 font-serif text-xl text-ink">
                {site.about.founder.name}
              </p>
              <p className="mt-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-maroon">
                {site.about.founder.role}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
