import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";

/* ============================================================
   Button — shared call-to-action.
   Renders next/link for internal routes, a plain anchor for
   external / tel: / mailto: links.
   ============================================================ */

type Variant = "gold" | "outlineLight" | "outlineDark";

const variantClass: Record<Variant, string> = {
  gold: "btn btn-gold",
  outlineLight: "btn btn-outline-light",
  outlineDark: "btn btn-outline-dark",
};

export default function Button({
  href,
  children,
  variant = "gold",
  arrow = true,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const classes = `${variantClass[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="btn-arrow h-4 w-4" />}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {content}
    </a>
  );
}
