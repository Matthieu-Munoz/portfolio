/**
 * Theme constants shared by the server (`TuilesDocument`'s boot script) and
 * the client (`ThemeToggle`). Kept out of the `"use client"` module: from
 * the server, anything exported there is a client reference, not a value.
 */

export const THEME_STORAGE_KEY = "color-scheme";

/**
 * Inline script for <head>, placed right after <meta name="color-scheme">.
 * Applies a stored override before first paint. Keep it tiny.
 */
export const themeBootScript = `try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch(e){}`;
