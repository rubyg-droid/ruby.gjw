import Link from "next/link";
import Image from "next/image";
import Placeholder from "./Placeholder";
import { ArrowRight } from "./icons";
import type { Collection } from "@/content/site";

/* ============================================================
   CollectionCard — a jewellery category tile.
   Shows the collection photograph (falling back to an on-brand
   placeholder if no image is set). Hover lifts and deepens the
   card, zooms the image and reveals the description.
   ============================================================ */

export default function CollectionCard({
  collection,
  index,
}: {
  collection: Collection;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link
      href="/contact"
      aria-label={`Enquire about our ${collection.name}`}
      className="group relative block overflow-hidden rounded-2xl border border-gold/15 shadow-[0_18px_44px_-30px_rgba(20,18,16,0.6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_40px_72px_-32px_rgba(20,18,16,0.72)]"
    >
      <div className="relative aspect-[4/5]">
        {/* image — zooms gently on hover */}
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
          {collection.image ? (
            <Image
              src={collection.image}
              alt={`${collection.name} — gold jewellery crafted by Ruby Gems and Jewellery Works`}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
              className="object-cover"
            />
          ) : (
            <Placeholder motif={collection.motif} toneIndex={index} />
          )}
        </div>

        {/* catalogue index */}
        <span className="absolute left-5 top-4 z-10 font-serif text-base text-gold-pale [text-shadow:0_1px_10px_rgba(0,0,0,0.7)]">
          {num}
        </span>

        {/* legibility gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-night via-night/80 to-transparent"
          aria-hidden="true"
        />

        {/* content */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="font-serif text-2xl text-cream">{collection.name}</h3>

          <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-cream/0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-h-32 group-hover:text-cream/75">
            {collection.description}
          </p>

          <span className="mt-3 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-gold-light">
            Enquire
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
