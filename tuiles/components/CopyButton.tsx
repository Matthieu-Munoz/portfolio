"use client";

import { useEffect, useRef } from "react";
import { type ButtonVariant, buttonClass } from "./Button";
import styles from "./CopyButton.module.css";

export interface CopyButtonProps {
  /** The text written to the clipboard. */
  value: string;
  /** Visible label: "Copier l’adresse". */
  children: string;
  /** Said and shown after a copy: "Adresse copiée." */
  copied: string;
  /** Said and shown when the clipboard refuses: "Copie impossible. Sélectionnez l’adresse." */
  failed: string;
  variant?: ButtonVariant;
}

let lastMessage = "";

/**
 * Copies a value and confirms in a bubble that is also the live region, so
 * sighted and screen reader users get the same message. Never disabled while
 * confirming: copying again is harmless.
 */
export function CopyButton({
  value,
  children,
  copied,
  failed,
  variant = "secondary",
}: CopyButtonProps) {
  const tip = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let ok = true;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      ok = false;
    }
    const b = button.current;
    const t = tip.current;
    if (!b || !t) return;
    clearTimeout(timer.current);
    b.removeAttribute("data-copied");
    b.removeAttribute("data-failed");
    t.textContent = "";
    let message = ok ? copied : failed;
    // VoiceOver skips a message identical to the last one: make it differ.
    if (message === lastMessage) message += "\u00A0";
    lastMessage = message;
    b.setAttribute(ok ? "data-copied" : "data-failed", "");
    requestAnimationFrame(() => {
      t.textContent = message;
    });
    timer.current = setTimeout(() => {
      b.removeAttribute("data-copied");
      b.removeAttribute("data-failed");
      t.textContent = "";
    }, 2400);
  }

  return (
    <span className={styles.wrap}>
      <button
        ref={button}
        type="button"
        className={buttonClass(variant, styles.button)}
        onClick={copy}
      >
        {children}
      </button>
      <span ref={tip} className={styles.tip} role="status" />
    </span>
  );
}
