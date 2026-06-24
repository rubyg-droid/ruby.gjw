/* ============================================================
   Icon set — inline SVG, no external dependency.
   Every icon inherits `currentColor` and accepts a className.
   Decorative icons are aria-hidden by default.
   ============================================================ */

type IconProps = {
  className?: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---- Brand glyph: a faceted gem ---- */
export function Gem({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M5 9.2 12 3l7 6.2L12 21Z" />
        <path d="M5 9.2h14" />
        <path d="M12 3 9.3 9.2 12 21" />
        <path d="M12 3l2.7 6.2L12 21" />
      </g>
    </svg>
  );
}

/* ---- UI ---- */
export function Menu({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M3 7h18" />
        <path d="M3 12h18" />
        <path d="M3 17h18" />
      </g>
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M5 5l14 14" />
        <path d="M19 5 5 19" />
      </g>
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M4 12h15" />
        <path d="m13 5 7 7-7 7" />
      </g>
    </svg>
  );
}

export function ChevronDown({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path {...stroke} d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* ---- Contact ---- */
export function Phone({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        {...stroke}
        d="M6.5 3.5h3l1.5 4-2 1.3a12 12 0 0 0 5.4 5.4l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"
      />
    </svg>
  );
}

export function Mail({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="m3.5 6.5 8.5 6 8.5-6" />
      </g>
    </svg>
  );
}

export function MapPin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </g>
    </svg>
  );
}

export function Clock({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </g>
    </svg>
  );
}

export function Receipt({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21Z" />
        <path d="M9 8h6" />
        <path d="M9 12h6" />
      </g>
    </svg>
  );
}

/* ---- Social ---- */
export function WhatsApp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"
      />
    </svg>
  );
}

export function Instagram({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="3.8" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function Facebook({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        {...stroke}
        d="M14.5 8.5V6.8c0-.8.4-1.3 1.4-1.3h1.4V2.6c-.7-.1-1.6-.2-2.5-.2-2.6 0-4.1 1.5-4.1 4.2v1.9H8v3.2h2.6V21h3.9v-9.3h2.7l.4-3.2h-3.1Z"
      />
    </svg>
  );
}

/* ---- Service icons ---- */
export function ServiceIcon({
  name,
  className,
}: IconProps & { name: string }) {
  switch (name) {
    case "handshake":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g {...stroke}>
            <path d="M3 8.5 7 6l4 2.5" />
            <path d="M21 8.5 17 6l-4 2.5" />
            <path d="M11 8.5 8.5 11a1.5 1.5 0 0 0 2.1 2.1l.9-.9.9.9a1.5 1.5 0 0 0 2.1-2.1L13 8.5" />
            <path d="M3 8.5v6l3 2 2.5-2.3" />
            <path d="M21 8.5v6l-3 2-2.5-2.3" />
          </g>
        </svg>
      );
    case "pencil":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g {...stroke}>
            <path d="M14.5 5.5 18.5 9.5 8 20l-4.5 1L4.5 16.5Z" />
            <path d="M13 7 17 11" />
          </g>
        </svg>
      );
    case "stack":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g {...stroke}>
            <path d="m12 3 8 4-8 4-8-4 8-4Z" />
            <path d="m4 12 8 4 8-4" />
            <path d="m4 17 8 4 8-4" />
          </g>
        </svg>
      );
    case "tag":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g {...stroke}>
            <path d="M4 4h7l9 9-7 7-9-9V4Z" />
            <circle cx="8.5" cy="8.5" r="1.4" />
          </g>
        </svg>
      );
    case "sparkle":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g {...stroke}>
            <path d="M12 3c.6 4 1.5 4.9 5.5 5.5C13.5 9.1 12.6 10 12 14c-.6-4-1.5-4.9-5.5-5.5C10.5 7.9 11.4 7 12 3Z" />
            <path d="M18 14c.3 1.8.7 2.2 2.5 2.5-1.8.3-2.2.7-2.5 2.5-.3-1.8-.7-2.2-2.5-2.5 1.8-.3 2.2-.7 2.5-2.5Z" />
          </g>
        </svg>
      );
    default:
      return <Gem className={className} />;
  }
}

/* ---- Collection placeholder motifs (line-art jewellery) ---- */
export function CollectionMotif({
  name,
  className,
}: IconProps & { name: string }) {
  const m = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "necklace":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <path d="M24 30c0 30 16 46 36 46s36-16 36-46" />
            <path d="M60 76v9" />
            <path d="m60 85 6 7-6 9-6-9 6-7Z" />
            <circle cx="24" cy="30" r="2.6" />
            <circle cx="96" cy="30" r="2.6" />
          </g>
        </svg>
      );
    case "bangle":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <ellipse cx="60" cy="60" rx="34" ry="34" />
            <ellipse cx="60" cy="60" rx="25" ry="25" />
            <path d="M36 38c8 6 40 6 48 0" />
          </g>
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <circle cx="60" cy="70" r="27" />
            <circle cx="60" cy="70" r="19" />
            <path d="m60 24 9 13H51l9-13Z" />
            <path d="M51 37h18l-3 8H54l-3-8Z" />
          </g>
        </svg>
      );
    case "chain":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <ellipse cx="42" cy="42" rx="9" ry="14" transform="rotate(-45 42 42)" />
            <ellipse cx="60" cy="60" rx="9" ry="14" transform="rotate(-45 60 60)" />
            <ellipse cx="78" cy="78" rx="9" ry="14" transform="rotate(-45 78 78)" />
          </g>
        </svg>
      );
    case "earring":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <path d="M48 30a8 8 0 1 1 16 0" />
            <path d="M56 38v8" />
            <path d="m56 46 9 10-9 30-9-30 9-10Z" />
            <circle cx="56" cy="62" r="3" />
          </g>
        </svg>
      );
    case "bridal":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <path d="M30 40c0 22 14 34 30 34s30-12 30-34" />
            <path d="M44 56l-4 8M60 62v8M76 56l4 8" />
            <circle cx="40" cy="68" r="3" />
            <circle cx="60" cy="74" r="3.4" />
            <circle cx="80" cy="68" r="3" />
            <path d="m60 80 5 6-5 8-5-8 5-6Z" />
          </g>
        </svg>
      );
    case "temple":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <path d="M40 84V58l20-22 20 22v26Z" />
            <path d="M52 84V70h16v14" />
            <path d="M60 36V24M50 30h20" />
            <path d="M40 58h40" />
          </g>
        </svg>
      );
    case "pendant":
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g {...m}>
            <path d="M34 34c10 8 42 8 52 0" />
            <circle cx="34" cy="34" r="2.4" />
            <circle cx="86" cy="34" r="2.4" />
            <path d="M60 48v6" />
            <path d="m60 54 14 16-14 22-14-22 14-16Z" />
            <circle cx="60" cy="72" r="6" />
          </g>
        </svg>
      );
    default:
      return <Gem className={className} />;
  }
}
