import Image from "next/image";
import { site } from "@/content/site";
import Button from "./Button";
import { Gem, ChevronDown } from "./icons";

/* ============================================================
   HomeHero — full-height heritage hero.
   Dark, framed in a gold hairline, with a staggered entrance.
   ============================================================ */

const trustline = [
  "BIS-Hallmarked Gold",
  "Wholesale & Trade Only",
  `Established ${site.foundedYear}`,
];

export default function HomeHero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-night text-cream">
      {/* background photograph */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={site.images.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-night/72" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(20,18,16,0.62), rgba(20,18,16,0.42) 48%, rgba(20,18,16,0.95))",
          }}
        />
      </div>

      {/* warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 32%, rgba(184,144,47,0.26), transparent 70%)",
        }}
      />
      {/* deep maroon wash at the base */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(74,20,29,0.45), transparent)",
        }}
      />
      {/* oversized faint gem watermark */}
      <Gem
        className="pointer-events-none absolute -right-16 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 text-gold/[0.05] md:right-[6%]"
      />

      {/* gold hairline frame */}
      <div
        className="pointer-events-none absolute inset-3 border border-gold/20 sm:inset-5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-3 border border-gold/[0.07] sm:inset-5 [transform:scale(0.992)]"
        aria-hidden="true"
      />

      <div className="container-luxe relative py-32 text-center">
        {/* eyebrow */}
        <div className="rise flex items-center justify-center gap-4 [animation-delay:0.1s]">
          <span className="h-px w-10 bg-gold/50" />
          <span className="eyebrow text-gold-light">{site.hero.eyebrow}</span>
          <span className="h-px w-10 bg-gold/50" />
        </div>

        {/* headline */}
        <h1 className="mx-auto mt-8 max-w-4xl text-balance display-fluid leading-[1.04] text-cream">
          <span className="rise block [animation-delay:0.25s]">
            {site.hero.headline[0]}
          </span>
          <span className="rise mt-1 block italic text-gold-pale [animation-delay:0.4s]">
            {site.hero.headline[1]}
          </span>
        </h1>

        {/* intro */}
        <p className="rise mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-cream/70 md:text-lg [animation-delay:0.55s]">
          {site.hero.intro}
        </p>

        {/* CTAs */}
        <div className="rise mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:0.7s]">
          <Button href="/collections" variant="gold">
            View Collections
          </Button>
          <Button href="/contact" variant="outlineLight">
            Get in Touch
          </Button>
        </div>

        {/* trustline */}
        <ul className="rise mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 [animation-delay:0.85s]">
          {trustline.map((item, i) => (
            <li key={item} className="flex items-center gap-6">
              {i > 0 && (
                <Gem className="h-2.5 w-2.5 text-gold/60" aria-hidden="true" />
              )}
              <span className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-cream/55">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* scroll cue */}
      <div className="fade-in absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 [animation-delay:1.1s]">
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-cream/40">
          Discover
        </span>
        <span
          style={{ animation: "scroll-cue 2.2s var(--ease-soft) infinite" }}
        >
          <ChevronDown className="h-4 w-4 text-gold" />
        </span>
      </div>
    </section>
  );
}
