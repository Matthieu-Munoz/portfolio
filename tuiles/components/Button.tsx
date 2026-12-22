import clsx from "clsx";
import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "green";
export type ButtonSize = "normal" | "small" | "large";

interface Common {
  /**
   * primary: the one main action of a block, black. secondary: the others,
   * ochre. inverse: white, on the contact band. green: phone menu only.
   */
  variant?: ButtonVariant;
  /** normal: 56 px. small: 44 px, header and menu. large: 80 px, next project. */
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export const buttonClass = (
  variant: ButtonVariant = "primary",
  className?: string,
  size: ButtonSize = "normal",
) => clsx(styles.button, styles[variant], styles[size], className);

/** A real button: does something on this page. */
export function Button({
  variant,
  size,
  className,
  children,
  type = "button",
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClass(variant, className, size)}
      {...rest}
    >
      {children}
    </button>
  );
}

/** A link that looks like a button: goes somewhere. Internal paths use next/link, except a file to download. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: Common & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  >) {
  const cls = buttonClass(variant, className, size);
  if (href.startsWith("/") && !href.startsWith("//") && !rest.download) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
