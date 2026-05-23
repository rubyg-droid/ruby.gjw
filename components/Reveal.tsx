"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ============================================================
   Reveal — fades + lifts its children into view on scroll.

   Robust against fast scrolling and anchor jumps:
   • If the element is already within or above the viewport on
     mount (e.g. the page loaded at an anchor), it reveals at once.
   • The observer also reveals the element once it has been
     scrolled past, so a quick fling never leaves a blank section.

   Respects prefers-reduced-motion (handled in globals.css).
   ============================================================ */

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already on screen (or scrolled past) when mounted — reveal immediately.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal when the element intersects the viewport, or once it
        // has moved above it (covers fast scrolls that skip a section).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
