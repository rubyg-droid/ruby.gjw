import { CollectionMotif } from "./icons";

/* ============================================================
   Placeholder — an elegant, on-brand stand-in for a real
   jewellery photograph.

   Renders a deep gradient tile with a gold inner frame and a
   line-art jewellery motif. Sized to fill its parent, so a
   real <Image> can replace it later with no layout change.
   ============================================================ */

const tones = [
  "from-night via-night-soft to-night",
  "from-maroon-deep via-night to-night",
  "from-night-soft via-night to-night-soft",
];

export default function Placeholder({
  motif,
  toneIndex = 0,
  className = "",
}: {
  motif: string;
  toneIndex?: number;
  className?: string;
}) {
  const tone = tones[toneIndex % tones.length];

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-linear-to-br ${tone} ${className}`}
      aria-hidden="true"
    >
      {/* warm radial sheen */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 36%, rgba(228,205,134,0.2), transparent 62%)",
        }}
      />
      {/* gold inner frame */}
      <div className="absolute inset-4 border border-gold/25" />
      <div className="absolute inset-4 border border-gold/10 [transform:scale(0.96)]" />

      {/* jewellery motif */}
      <CollectionMotif
        name={motif}
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 text-gold-pale/75 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </div>
  );
}
