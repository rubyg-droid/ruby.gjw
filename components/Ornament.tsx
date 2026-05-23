import { Gem } from "./icons";

/* ============================================================
   Ornament — a gem flanked by two hairlines.
   Recurring heritage motif used under section headings and
   as an elegant divider. Inherits colour from `currentColor`,
   so set the colour on a parent (e.g. `text-gold`).
   ============================================================ */

export default function Ornament({
  className = "",
  lineWidth = "w-14",
}: {
  className?: string;
  lineWidth?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className={`h-px ${lineWidth} bg-gradient-to-r from-transparent to-current opacity-55`}
      />
      <Gem className="h-3.5 w-3.5 shrink-0" />
      <span
        className={`h-px ${lineWidth} bg-gradient-to-l from-transparent to-current opacity-55`}
      />
    </div>
  );
}
