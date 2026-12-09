"use client";

import clsx from "clsx";
import type {
  FieldErrors,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import TextareaAutosize from "react-textarea-autosize";
import type { ContactFormValues } from "../Contact";

export function Field({
  label,
  name,
  type = "text",
  tip = "",
  rules = { required: true },
  rhfregister,
  rhferror,
}: {
  label: string;
  name: keyof ContactFormValues;
  type?: "text" | "email" | "textarea";
  tip?: string;
  rules?: RegisterOptions<ContactFormValues, keyof ContactFormValues>;
  rhfregister: UseFormRegister<ContactFormValues>;
  rhferror: FieldErrors<ContactFormValues>;
}) {
  const cssClass = clsx("input-container", { "input-error": rhferror[name] });

  if (type === "textarea") {
    return (
      <div className={cssClass}>
        <TextareaAutosize
          className="input-container__textarea"
          required
          maxRows={4}
          style={{ resize: "none" }}
          {...rhfregister(name, rules)}
          id={name}
        />
        <label htmlFor={name}>{label}</label>
        <AiOutlineExclamationCircle
          className="error__icon"
          aria-label={tip}
          data-cooltipz-dir="top"
        />
        <div className="bar" />
      </div>
    );
  }

  return (
    <div className={cssClass}>
      <input type={type} {...rhfregister(name, rules)} id={name} />
      <label htmlFor={name}>{label}</label>
      <div
        className="error__icon"
        role="img"
        aria-label={tip}
        data-cooltipz-dir="left"
      >
        <AiOutlineExclamationCircle className="error__icon" />
      </div>
      <div className="bar" />
    </div>
  );
}
