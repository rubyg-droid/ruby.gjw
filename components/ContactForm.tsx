"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { ArrowRight, Gem } from "./icons";

/* ============================================================
   ContactForm — validated B2B enquiry form.

   Submission behaviour:
   • If site.formEndpoint is set → POSTs the enquiry as JSON
     (works with Formspree, Web3Forms, etc.).
   • If it is empty → falls back to a pre-filled mailto: link,
     opening the visitor's email app. No backend required.
   ============================================================ */

type Field = "name" | "business" | "email" | "phone" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const empty: Values = {
  name: "",
  business: "",
  email: "",
  phone: "",
  message: "",
};

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Please enter a valid email address.";
  if (v.phone.replace(/\D/g, "").length < 7)
    e.phone = "Please enter a valid phone number.";
  if (v.message.trim().length < 10)
    e.message = "Please tell us a little more about your enquiry.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (field: Field) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((s) => ({ ...s, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");

    const subject = `Trade enquiry — ${values.name}`;
    const body = [
      `Name: ${values.name}`,
      `Business: ${values.business || "—"}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      "",
      values.message,
    ].join("\n");

    try {
      if (site.formEndpoint) {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ...values, subject }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // No endpoint configured — open the visitor's email app.
        window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(body)}`;
      }
      setValues(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-gold/30 bg-sand/60 p-10 text-center shadow-[0_24px_56px_-36px_rgba(20,18,16,0.5)] sm:p-14">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
          <Gem className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-serif text-3xl text-ink">
          Thank you for your enquiry
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          {site.formEndpoint
            ? "Your enquiry has reached our workshop. We will respond within one business day."
            : "Your email app should now be opening with your enquiry pre-filled. If it does not, please write to us directly."}
        </p>
        <a
          href={`mailto:${site.contact.email}`}
          className="mt-4 text-sm text-gold underline-offset-4 hover:underline"
        >
          {site.contact.email}
        </a>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-outline-dark mt-8"
        >
          <span>Send another enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="name"
          label="Your name"
          required
          value={values.name}
          onChange={update("name")}
          error={errors.name}
          autoComplete="name"
        />
        <TextField
          id="business"
          label="Business / shop name"
          value={values.business}
          onChange={update("business")}
          error={errors.business}
          autoComplete="organization"
        />
        <TextField
          id="email"
          label="Email address"
          type="email"
          required
          value={values.email}
          onChange={update("email")}
          error={errors.email}
          autoComplete="email"
        />
        <TextField
          id="phone"
          label="Phone number"
          type="tel"
          required
          value={values.phone}
          onChange={update("phone")}
          error={errors.phone}
          autoComplete="tel"
        />
      </div>

      <Wrapper id="message" label="Your enquiry" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={update("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell us what you are looking for — a collection, a custom piece, quantities, timelines…"
          className="w-full resize-y rounded-xl border border-ink/15 bg-cream px-4 py-3.5 text-sm text-ink transition duration-300 placeholder:text-ink-soft/50 focus:border-gold focus:shadow-[0_0_0_4px_rgba(184,144,47,0.13)] focus:outline-none"
        />
      </Wrapper>

      {status === "error" && (
        <p className="rounded-xl border border-maroon/30 bg-maroon/5 px-4 py-3 text-sm text-maroon">
          Something went wrong while sending your enquiry. Please try again, or
          contact us directly at {site.contact.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-gold mt-1 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </span>
        {status !== "submitting" && (
          <ArrowRight className="btn-arrow h-4 w-4" />
        )}
      </button>

      <p className="text-xs text-ink-soft">
        We respond to trade enquiries within one business day. Your details are
        used only to reply to you.
      </p>
    </form>
  );
}

/* ---- Field building blocks ---- */

function Wrapper({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-soft"
      >
        {label}
        {required && <span className="ml-1 text-maroon">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-maroon">
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <Wrapper id={id} label={label} required={required} error={error}>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3.5 text-sm text-ink transition duration-300 placeholder:text-ink-soft/50 focus:border-gold focus:shadow-[0_0_0_4px_rgba(184,144,47,0.13)] focus:outline-none"
      />
    </Wrapper>
  );
}
