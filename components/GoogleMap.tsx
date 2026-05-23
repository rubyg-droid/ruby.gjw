import { site } from "@/content/site";

/* ============================================================
   GoogleMap — responsive, lazy-loaded map embed.
   Uses Google Maps' no-API-key "output=embed" URL.
   TODO: set the real address in content/site.ts (mapEmbedSrc).
   ============================================================ */

export default function GoogleMap() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/25 shadow-[0_28px_60px_-38px_rgba(20,18,16,0.5)] sm:aspect-[16/10]">
      <iframe
        title={`Map showing the location of ${site.shortName}`}
        src={site.contact.mapEmbedSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
