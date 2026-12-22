"use server";

import { contact } from "@/lib/site";

export type ContactField = "name" | "phone" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  /** Entered values, so a failed send does not clear the form. */
  values?: Partial<Record<ContactField, string>>;
};

const limits: Record<ContactField, number> = { name: 120, phone: 30, email: 200, message: 5000 };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s()-]{7,20}$/;

function read(formData: FormData, field: ContactField) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim().slice(0, limits[field]) : "";
}

const sent: ContactState = {
  status: "success",
  message: `Dziękuję, wiadomość dotarła. Odpowiem w ciągu ${contact.responseTime}.`,
};

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: people never see this field, bots fill it. Pretend it worked.
  if (formData.get("company_website")) return sent;

  const values = {
    name: read(formData, "name"),
    phone: read(formData, "phone"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Proszę podać imię i nazwisko.";
  if (!values.email) errors.email = "Proszę podać adres e-mail.";
  else if (!emailPattern.test(values.email)) errors.email = "Ten adres e-mail wygląda na niepełny.";
  if (values.phone && !phonePattern.test(values.phone))
    errors.phone = "Proszę podać numer telefonu, np. 600 100 200.";
  if (!values.message) errors.message = "Proszę napisać kilka słów o kancelarii.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Proszę poprawić zaznaczone pola.", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const failed: ContactState = {
    status: "error",
    message: `Nie udało się wysłać wiadomości. Proszę spróbować ponownie albo napisać na ${contact.email}.`,
    values,
  };

  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return failed;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Formularz Kancelaria Web <formularz@kancelariaweb.pl>",
      to: [process.env.CONTACT_TO ?? contact.email],
      reply_to: values.email,
      subject: `Zapytanie ze strony: ${values.name}`,
      text: [
        `Imię i nazwisko: ${values.name}`,
        `E-mail: ${values.email}`,
        `Telefon: ${values.phone || "nie podano"}`,
        "",
        values.message,
      ].join("\n"),
    }),
  }).catch((error: unknown) => {
    console.error("Contact form: request to Resend failed.", error);
    return null;
  });

  if (!response?.ok) {
    if (response) console.error("Contact form: Resend answered", response.status, await response.text());
    return failed;
  }

  return sent;
}
