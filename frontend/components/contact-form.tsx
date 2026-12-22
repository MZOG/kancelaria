"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { trackEvent } from "@/components/analytics";
import { sendContactMessage, type ContactField, type ContactState } from "@/lib/contact-action";

const initialState: ContactState = { status: "idle" };

type FieldProps = {
  name: ContactField;
  label: string;
  state: ContactState;
  optional?: boolean;
  className?: string;
} & (
  | { multiline: true; type?: never; autoComplete?: never; inputMode?: never }
  | {
      multiline?: false;
      type: "text" | "email" | "tel";
      autoComplete: string;
      inputMode?: "tel" | "email";
    }
);

function Field({ name, label, state, optional, className, ...input }: FieldProps) {
  const id = `kontakt-${name}`;
  const error = state.errors?.[name];
  const shared = {
    id,
    name,
    required: !optional,
    defaultValue: state.values?.[name],
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-blad` : undefined,
    className: "field",
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm">
        {label}
        {optional && <span className="text-muted"> (opcjonalnie)</span>}
      </label>
      {input.multiline ? (
        <textarea {...shared} rows={6} maxLength={5000} className="field resize-y" />
      ) : (
        <input
          {...shared}
          type={input.type}
          autoComplete={input.autoComplete}
          inputMode={input.inputMode}
          maxLength={name === "phone" ? 30 : 200}
        />
      )}
      {error && (
        <p id={`${id}-blad`} className="field-error mt-2 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // After a send, move focus to the result so keyboard and screen reader users hear it.
  useEffect(() => {
    if (state.status === "success") {
      statusRef.current?.focus();
      trackEvent("Formularz wysłany", { strona: window.location.pathname });
    }
    if (state.status === "error") {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (firstInvalid ?? statusRef.current)?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="border border-gold/50 p-6 text-left md:p-8"
      >
        <p className="font-serif text-2xl">Wiadomość wysłana</p>
        <p className="mt-3 text-muted">{state.message}</p>
      </div>
    );
  }

  // `key` resets the uncontrolled fields to the returned values after each attempt.
  return (
    <form
      ref={formRef}
      key={JSON.stringify(state.values ?? {})}
      action={formAction}
      noValidate
      className="grid gap-6 text-left sm:grid-cols-2"
    >
      <Field name="name" label="Imię i nazwisko" type="text" autoComplete="name" state={state} />
      <Field
        name="phone"
        label="Numer telefonu"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        optional
        state={state}
      />
      <Field
        name="email"
        label="E-mail"
        type="email"
        autoComplete="email"
        inputMode="email"
        state={state}
        className="sm:col-span-2"
      />
      <Field
        name="message"
        label="Wiadomość"
        multiline
        state={state}
        className="sm:col-span-2"
      />

      {/* Honeypot, hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="kontakt-www">Strona www</label>
        <input id="kontakt-www" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2">
        {state.status === "error" && (
          <div ref={statusRef} tabIndex={-1} role="alert" className="field-error text-sm">
            {state.message}
          </div>
        )}
        <p className="text-sm text-muted">
          Dane z formularza wykorzystam tylko do odpowiedzi na wiadomość. Szczegóły w{" "}
          <Link href="/polityka-prywatnosci" className="text-link hover:text-foreground">
            polityce prywatności
          </Link>
          .
        </p>
        <div>
          <button type="submit" className="button button-gold" disabled={pending}>
            {pending ? "Wysyłanie…" : "Wyślij wiadomość"}
          </button>
        </div>
      </div>
    </form>
  );
}
