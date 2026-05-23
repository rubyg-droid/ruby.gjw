import { site } from "@/content/site";
import Reveal from "./Reveal";
import { Gem } from "./icons";

/* ============================================================
   WhyChooseUs — a hairline grid of trust signals.
   Designed for a dark section background.
   ============================================================ */

export default function WhyChooseUs() {
  return (
    <div className="grid border-l border-t border-cream/10 sm:grid-cols-2 lg:grid-cols-3">
      {site.whyChooseUs.map((item, i) => (
        <div
          key={item.title}
          className="border-b border-r border-cream/10"
        >
          <Reveal delay={(i % 3) * 90} className="h-full">
            <div className="group flex h-full flex-col p-8 transition-colors duration-500 hover:bg-night-soft sm:p-9">
              <div className="flex items-center gap-3">
                <Gem className="h-4 w-4 shrink-0 text-gold transition-transform duration-500 group-hover:rotate-180" />
                <span className="eyebrow text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-cream">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">
                {item.text}
              </p>
            </div>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
