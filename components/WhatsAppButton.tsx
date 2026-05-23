import { site } from "@/content/site";
import { WhatsApp } from "./icons";

/* ============================================================
   WhatsAppButton — fixed floating chat button.
   Opens WhatsApp with a pre-filled enquiry message.
   ============================================================ */

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    `Hello ${site.shortName}, I would like to enquire about your gold jewellery.`,
  );
  const href = `https://wa.me/${site.contact.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      {/* Hover label */}
      <span className="mr-3 hidden -translate-x-2 whitespace-nowrap border border-gold/30 bg-cream px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center">
        {/* pulse ring */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366]"
          style={{ animation: "pulse-ring 2.6s var(--ease-soft) infinite" }}
          aria-hidden="true"
        />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-105">
          <WhatsApp className="h-7 w-7" />
        </span>
      </span>
    </a>
  );
}
