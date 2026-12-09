"use client";

import { send as sendEmailJs } from "@emailjs/browser";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useAppContext } from "../../context/state";
import type { ContactData } from "../../data/data";
import { Field } from "../Field";
import { Loader } from "../Loader";
import { SectionTitle } from "../SectionTitle";

const DynamicContactMap = dynamic(() => import("../ContactMap"), {
  ssr: false,
});

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ data }: { data: ContactData }) {
  const { contact } = useAppContext();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";

    contact.setCfIsLoading(true);
    try {
      const res = await sendEmailJs(
        serviceId,
        templateId,
        {
          message: values.message,
          from_name: values.name,
          reply_to: values.email,
          subject: values.subject,
        },
        publicKey,
      );
      if (res.status === 200) {
        contact.setCfIsSent(true);
        reset();
      }
    } catch (err) {
      console.error("Failed to send contact email:", err);
    } finally {
      contact.setCfIsLoading(false);
    }
  };

  return (
    <div className="contact">
      <SectionTitle title="Contact" />
      <div className="contact__ctn">
        <div className="contact__infos">
          <DynamicContactMap />
          <div className="contact__infos__mail">
            matthieu.munoz.pro@gmail.com
          </div>
          <div className="contact__infos__sep" />
          <div className="contact__infos__num">[numéro retiré]</div>
        </div>
        <form
          className="contact__form"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
        >
          {contact.cfIsLoading ? (
            <Loader />
          ) : contact.cfIsSent ? (
            <div className="contact__form__confirm">
              <Image
                className="contact__form__confirm__img"
                alt="Sending confirmation icon"
                src="/static/images/done-sent.svg"
                width={350}
                height={247}
              />
              Bien récu, merci !
              <button
                type="button"
                className="contact__form__submit"
                onClick={() => contact.setCfIsSent(false)}
              >
                Retour
              </button>
            </div>
          ) : (
            <div className="contact__form__inputs">
              <Field
                label={data.name}
                name="name"
                tip="Merci de saisir un nom d'au moins 3 caractères"
                rules={{ required: true, minLength: 3 }}
                rhfregister={register}
                rhferror={errors}
              />
              <Field
                label={data.email}
                name="email"
                type="text"
                tip="Merci de saisir un email valide"
                rules={{ required: true, pattern: EMAIL_PATTERN }}
                rhfregister={register}
                rhferror={errors}
              />
              <Field
                label={data.subject}
                name="subject"
                tip="Merci de saisir un sujet d'au moins 3 caractères"
                rules={{ required: true, minLength: 3 }}
                rhfregister={register}
                rhferror={errors}
              />
              <Field
                label={data.message}
                name="message"
                type="textarea"
                tip="Merci de saisir un message d'au moins 30 caractères"
                rules={{ required: true, minLength: 30 }}
                rhfregister={register}
                rhferror={errors}
              />
              <button type="submit" className="contact__form__submit">
                {data.send}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
