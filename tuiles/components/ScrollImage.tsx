"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * A drawing in a box that may scroll sideways: one image for a screen
 * reader, described by `label`. The keyboard stops on it only while it
 * scrolls. Without JavaScript it always does, so it can still be reached.
 */
export function ScrollImage({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(true);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const observer = new ResizeObserver(() =>
      setScrolls(box.scrollWidth > box.clientWidth),
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      // While it scrolls, the keyboard needs to reach it.
      tabIndex={scrolls ? 0 : undefined}
      data-scroller=""
      className={className}
    >
      {children}
    </div>
  );
}
