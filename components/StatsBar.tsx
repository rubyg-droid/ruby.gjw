import { site } from "@/content/site";

/* ============================================================
   StatsBar — headline figures.
   tone="dark" for use on dark backgrounds.
   ============================================================ */

export default function StatsBar({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
      {site.stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex flex-col items-center px-3 text-center md:px-6 ${
            i > 0
              ? dark
                ? "md:border-l md:border-cream/15"
                : "md:border-l md:border-ink/10"
              : ""
          }`}
        >
          <span
            className={`font-serif text-5xl leading-none md:text-6xl ${
              dark ? "text-gold-light" : "text-gold"
            }`}
          >
            {stat.value}
            <span className="align-top text-2xl md:text-3xl">
              {stat.suffix}
            </span>
          </span>
          <span
            className={`mt-4 text-[0.72rem] font-medium uppercase tracking-[0.2em] ${
              dark ? "text-cream/55" : "text-ink-soft"
            }`}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
