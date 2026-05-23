import { ServiceIcon } from "./icons";
import type { Service } from "@/content/site";

/* ============================================================
   ServiceCard — one offering, with an icon and a gold accent
   that draws across the top on hover.
   ============================================================ */

export default function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream p-8 shadow-[0_16px_42px_-32px_rgba(20,18,16,0.5)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_36px_64px_-34px_rgba(20,18,16,0.55)]">
      {/* gold accent that draws in on hover */}
      <span
        className="absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
        aria-hidden="true"
      />

      <span className="eyebrow text-gold/70">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="mt-5 flex h-14 w-14 items-center justify-center border border-gold/30 text-gold transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-night">
        <ServiceIcon name={service.icon} className="h-7 w-7" />
      </span>

      <h3 className="mt-6 font-serif text-2xl text-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {service.description}
      </p>
    </article>
  );
}
