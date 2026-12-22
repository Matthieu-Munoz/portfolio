"use client";

import { useEffect } from "react";
import { withViewTransition } from "../motion";
import { THEME_STORAGE_KEY } from "../theme";
import { buttonClass } from "./Button";
import styles from "./ThemeToggle.module.css";

const meta = () =>
  document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
const systemScheme = () =>
  matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function read(): string | null {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Two states: follow the system, or the opposite of it. Picking the system's
 * own scheme removes the override instead of pinning it. Labels name the
 * action; CSS shows the right one, so it is correct before hydration.
 *
 * `icon` is the half-filled tile of the header, `button` a small button with
 * its words (phone menu). Both have the same name for assistive technology.
 */
export function ThemeToggle({
  toDark,
  toLight,
  look = "icon",
}: {
  toDark: string;
  toLight: string;
  look?: "icon" | "button";
}) {
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const m = meta();
      if (m)
        m.content =
          e.newValue === "light" || e.newValue === "dark"
            ? e.newValue
            : "light dark";
    };
    addEventListener("storage", onStorage);
    return () => removeEventListener("storage", onStorage);
  }, []);

  function toggle() {
    const system = systemScheme();
    const stored = read();
    const rendered = stored === "light" || stored === "dark" ? stored : system;
    const target = rendered === "dark" ? "light" : "dark";
    try {
      if (target === system) localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, target);
    } catch {}
    const m = meta();
    if (!m) return;
    // The new theme is laid over the old one, row by row.
    withViewTransition("theme", () => {
      m.content = target === system ? "light dark" : target;
    });
  }

  return (
    <button
      type="button"
      className={
        look === "icon" ? styles.icon : buttonClass("green", undefined, "small")
      }
      onClick={toggle}
    >
      {look === "icon" ? (
        <span className={styles.tile} aria-hidden="true" />
      ) : null}
      <span className={look === "icon" ? "visually-hidden" : undefined}>
        <span className={styles.toDark}>{toDark}</span>
        <span className={styles.toLight}>{toLight}</span>
      </span>
    </button>
  );
}
