import Image from "next/image";
import { site } from "@/content/site";
import { Instagram } from "./icons";

/* ============================================================
   InstagramFeed — a strip of six tiles linking to Instagram.

   Images come from site.images.instagram. To show a live feed,
   swap these for an Instagram feed widget — the layout stays.
   ============================================================ */

export default function InstagramFeed() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {site.images.instagram.map((src, i) => (
        <a
          key={i}
          href={site.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${site.shortName} on Instagram`}
          className="group relative aspect-square overflow-hidden rounded-xl border border-gold/15 shadow-[0_14px_34px_-26px_rgba(20,18,16,0.6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_26px_50px_-28px_rgba(20,18,16,0.7)]"
        >
          <Image
            src={src}
            alt="Gold jewellery by Ruby Gems and Jewellery Works"
            fill
            sizes="(min-width:1024px) 16vw, (min-width:640px) 30vw, 45vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          {/* hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-night/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Instagram className="h-7 w-7 text-gold-light" />
          </div>
        </a>
      ))}
    </div>
  );
}
