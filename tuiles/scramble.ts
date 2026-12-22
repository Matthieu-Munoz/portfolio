/**
 * Keeps a private value (postal address, phone number) out of the HTML and the
 * scripts in readable form, so a scraper that reads the page finds nothing.
 * It is not encryption: anyone who opens the page can still ask for the value.
 */
export function scramble(text: string): string {
  const bytes = new TextEncoder().encode(text).reverse();
  return btoa(String.fromCharCode(...bytes));
}

export function unscramble(code: string): string {
  const bytes = Uint8Array.from(atob(code), (c) => c.charCodeAt(0)).reverse();
  return new TextDecoder().decode(bytes);
}
