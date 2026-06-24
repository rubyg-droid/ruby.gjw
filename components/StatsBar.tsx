"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/* ============================================================
   StatsBar — headline figures that count up when scrolled
   into view. tone="dark" for use on dark backgrounds.
   ============================================================ */

/* Animates a single numeric value from 0 → target once `start`
   is true. Non-numeric values are shown as-is. Commas in the
   source (e.g. "10,000") are preserved in the output. */
function useCountUp(raw: string, start: boolean) {
  const target = Number(raw.replace(/,/g, ""));
  const isNumeric = raw.trim() !== "" && !Number.isNaN(target);
  const [value, setValue] = useState(isNumeric ? 0 : target);

  useEffect(() => {
    if (!start || !isNumeric) return;

    // Respect reduced-motion: a 0ms duration lands on the final
    // figure in the first frame, with no synchronous setState.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : 1600;
    let raf = 0;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = duration === 0 ? 1 : Math.min((now - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, isNumeric, target]);

  if (!isNumeric) return raw;
  return value.toLocaleString("en-IN");
}

function Stat({ raw, start }: { raw: string; start: boolean }) {
  const display = useCountUp(raw, start);
  return <>{display}</>;
}

export default function StatsBar({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top < window.innerHeight) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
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
            <Stat raw={stat.value} start={started} />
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
