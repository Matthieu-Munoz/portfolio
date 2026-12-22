"use client";

import { useEffect } from "react";

/**
 * Closes the menu popover when one of its links is followed (same-page
 * anchors included), or when the window grows wide enough for the inline
 * navigation: `wide` is the media query of that layout.
 */
export function MenuAutoClose({ id, wide }: { id: string; wide: string }) {
  useEffect(() => {
    const menu = document.getElementById(id);
    if (!menu) return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest("a")) return;
      if (menu.matches(":popover-open")) menu.hidePopover();
    };
    const query = matchMedia(wide);
    const onWide = () => {
      if (query.matches && menu.matches(":popover-open")) menu.hidePopover();
    };
    menu.addEventListener("click", onClick);
    query.addEventListener("change", onWide);
    return () => {
      menu.removeEventListener("click", onClick);
      query.removeEventListener("change", onWide);
    };
  }, [id, wide]);
  return null;
}
