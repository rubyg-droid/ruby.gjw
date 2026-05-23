import type { ReactNode } from "react";
import Ornament from "./Ornament";

/* ============================================================
   SectionHeading — numbered, catalogue-style section intro.
   eyebrow + optional index + serif title + optional intro
   + gem ornament.
   tone="light" for use on dark backgrounds.
   ============================================================ */

export default function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  align = "center",
  tone = "dark",
  className = "",
}: {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  intro?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col ${
        centered
          ? "mx-auto max-w-2xl items-center text-center"
          : "max-w-2xl items-start text-left"
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        {index && (
          <>
            <span className="eyebrow text-gold">{index}</span>
            <span className="h-px w-6 bg-gold/50" />
          </>
        )}
        <span className={`eyebrow ${light ? "text-gold-light" : "text-maroon"}`}>
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-5 text-pretty text-4xl md:text-[2.9rem] ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed md:text-lg ${
            light ? "text-cream/70" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      )}

      <Ornament
        className={`mt-7 ${light ? "text-gold-light" : "text-gold"}`}
      />
    </div>
  );
}
