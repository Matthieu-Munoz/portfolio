"use client";

import { type ButtonVariant, buttonClass } from "./Button";

/**
 * Opens the browser's print dialog, where the page can also be saved as PDF.
 * Hidden on paper.
 */
export function PrintButton({
  children,
  variant = "secondary",
}: {
  children: string;
  variant?: ButtonVariant;
}) {
  return (
    <button
      type="button"
      className={buttonClass(variant)}
      onClick={() => window.print()}
      data-print="hide"
    >
      {children}
    </button>
  );
}
