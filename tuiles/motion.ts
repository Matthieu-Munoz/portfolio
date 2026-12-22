/**
 * Motion helpers. The choreography itself is CSS (tuiles/styles/base.css,
 * "Motion"); docs: docs/tuiles/03-theming-and-motion.md.
 */

/**
 * Inline script for <head>. Marks a real page load with `data-entry` on
 * <html>, so the top roof is laid once.
 * - Not when a cross-document view transition animates the arrival (French
 *   ↔ English): the page being left knows for sure (`pageswap`), so it
 *   leaves a one-time note in sessionStorage for the next page. The new
 *   page cannot tell by itself: `pagereveal` fires before this script
 *   listens, and no frame runs before the transition has started.
 * - Not after a soft navigation: the attribute is gone after 1.5 s.
 * - Never with reduced motion.
 */
export const entryScript = `(function(){var d=document.documentElement,k="tuiles-vt",via=false;addEventListener("pageswap",function(e){if(e.viewTransition)try{sessionStorage.setItem(k,"1")}catch(x){}});try{via=sessionStorage.getItem(k)==="1";sessionStorage.removeItem(k)}catch(x){}if(via||matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-entry","");setTimeout(function(){d.removeAttribute("data-entry")},1500)})()`;

/**
 * Runs a DOM change inside a document view transition tagged `kind`
 * (`data-vt` on <html> while it runs), or directly when the browser has no
 * view transitions or the reader asked for reduced motion.
 */
export function withViewTransition(kind: string, update: () => void) {
  const d = document.documentElement;
  if (
    !("startViewTransition" in document) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }
  d.dataset.vt = kind;
  const t = document.startViewTransition(update);
  t.finished.finally(() => {
    delete d.dataset.vt;
  });
}

/**
 * Lays an element again: restarts the lay on it and on every `data-lay`
 * element inside it (blocks, and roofs, whose cover is a pseudo-element).
 * For `data-lay="now"` blocks and `Roof lay="now"`. Does nothing with
 * reduced motion.
 */
export function layAgain(el: Element) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const laid = [el, ...el.querySelectorAll("[data-lay]")]
    .filter((e) => e.hasAttribute("data-lay"))
    .map((e) => [e, e.getAttribute("data-lay") ?? ""] as const);
  // Taking the attribute off removes the animation; once the browser has
  // seen that, giving it back starts it from the beginning.
  for (const [e] of laid) e.removeAttribute("data-lay");
  void getComputedStyle(el).opacity;
  for (const [e] of laid) void getComputedStyle(e, "::after").translate;
  for (const [e, v] of laid) e.setAttribute("data-lay", v);
}
