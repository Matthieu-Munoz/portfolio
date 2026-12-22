import { scramble } from "@/tuiles/scramble";

/**
 * The publisher's postal address and phone number, for the legal notice only.
 * This repo is public, so they live in the environment (`LEGAL_ADDRESS`,
 * `LEGAL_PHONE`) and leave the server scrambled. null when either is missing:
 * the notice then shows « à compléter », and compose.prod.yml refuses to build.
 */
export function legalContact() {
  const address = process.env.LEGAL_ADDRESS;
  const phone = process.env.LEGAL_PHONE;
  if (!address || !phone) return null;
  return { address: scramble(address), phone: scramble(phone) };
}
