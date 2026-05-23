import Ornament from "./Ornament";
import { Gem } from "./icons";

/* ============================================================
   PageHeader — dark hero band for inner pages.
   Clears the fixed navbar and sets the page title.
   ============================================================ */

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-night text-cream">
      {/* warm glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(184,144,47,0.22), transparent 70%)",
        }}
      />
      {/* faint gem watermark */}
      <Gem
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 text-gold/[0.06]"
      />

      <div className="container-luxe relative pb-20 pt-36 text-center md:pb-24 md:pt-44">
        <p className="eyebrow text-gold-light">{eyebrow}</p>
        <h1 className="mx-auto mt-5 max-w-3xl text-balance text-[clamp(2.5rem,5.5vw,4.3rem)] leading-[1.05] text-cream">
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-cream/65 md:text-lg">
            {intro}
          </p>
        )}
        <Ornament className="mt-8 text-gold" />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(184,144,47,0.5), transparent)",
        }}
      />
    </section>
  );
}
