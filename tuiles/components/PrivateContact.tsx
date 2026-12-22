"use client";

import { useEffect, useRef, useState } from "react";
import { unscramble } from "../scramble";
import { Button } from "./Button";
import styles from "./PrivateContact.module.css";

export interface PrivateContactProps {
  /** The postal address, through `scramble`. */
  address: string;
  /** The phone number in international form ("+33 …"), through `scramble`. */
  phone: string;
  /** Visible label: « Afficher l’adresse et le téléphone ». */
  children: string;
}

/**
 * A postal address and a phone number shown on request. Until the click the
 * page holds them scrambled only. The button gives way to the text, so focus
 * moves to it: the keyboard keeps its place and screen readers read it.
 */
export function PrivateContact({
  address,
  phone,
  children,
}: PrivateContactProps) {
  const [shown, setShown] = useState(false);
  const text = useRef<HTMLElement>(null);

  useEffect(() => {
    if (shown) text.current?.focus();
  }, [shown]);

  if (!shown)
    return (
      <Button variant="secondary" size="small" onClick={() => setShown(true)}>
        {children}
      </Button>
    );

  const number = unscramble(phone);
  return (
    <address ref={text} tabIndex={-1} className={styles.text}>
      {unscramble(address)}
      <br />
      <a href={`tel:${number.replace(/[^+\d]/g, "")}`} data-bare="">
        {number}
      </a>
    </address>
  );
}
