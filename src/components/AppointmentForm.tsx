import { useEffect, useState } from "react";
import { BUSINESS, formEndpoint } from "../data/site";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import type { Locale } from "../i18n/utils";

type Status = "idle" | "submitting" | "success" | "error";

// Custom event the service cards fire to pre-select a service and scroll here.
export const BOOK_SERVICE_EVENT = "allancroft:book-service";

// Local YYYY-MM-DD for the date input's min attribute, so the picker hides past dates.
function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface Props {
  lang: Locale;
}

/**
 * Appointment request form. Lean fields, honeypot, real success state.
 *
 * Submits to formEndpoint (a Formspree form URL, set in site.ts) as JSON via
 * fetch. The owner-notification email is configured in the Formspree
 * dashboard, not here. The "service" value submitted is whatever this
 * locale's translated service name is, so a French visitor's lead reads in
 * French in the notification email.
 */
export default function AppointmentForm({ lang }: Props) {
  const dict = lang === "fr" ? fr : en;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Controlled so a "Book this service" card can pre-select the right option.
  const [service, setService] = useState("");
  // Computed at render time so the date picker's min stays current.
  const today = getTodayDateString();

  // Listen for service-card clicks dispatched on window.
  useEffect(() => {
    const onBook = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (name) setService(name);
    };
    window.addEventListener(BOOK_SERVICE_EVENT, onBook);
    return () => window.removeEventListener(BOOK_SERVICE_EVENT, onBook);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never fill this hidden field.
    if (data.get("company")) {
      setStatus("success"); // silently drop bots
      return;
    }

    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = dict.form.errNameRequired;
    if (!String(data.get("phone") || "").trim()) next.phone = dict.form.errPhoneRequired;
    const email = String(data.get("email") || "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = dict.form.errEmailInvalid;
    const date = String(data.get("date") || "").trim();
    if (date && date < today) next.date = dict.form.errDateInPast;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");

    // Post to Formspree as JSON. It replies { ok: true } (or an errors array)
    // instead of redirecting.
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
        setService(""); // form.reset() does not clear controlled React state
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center" role="status" aria-live="polite">
        <div className="icon-chip mx-auto mb-4 !bg-[var(--green)]/15 !text-[var(--green)]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mb-2 text-xl">{dict.form.successTitle}</h3>
        <p className="text-[var(--text)]">{dict.form.successBody}</p>
      </div>
    );
  }

  return (
    <form className="card p-6 sm:p-8" onSubmit={handleSubmit} noValidate>
      {/* Honeypot, visually hidden, off-screen, not announced. */}
      <div aria-hidden="true" className="absolute left-[-9999px]" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="company">{dict.form.companyHoneypot}</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={dict.form.name} required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            className="form-input"
          />
        </Field>

        <Field label={dict.form.phone} required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors.phone}
            className="form-input"
          />
        </Field>

        <Field label={dict.form.emailOptional} error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            onChange={(e) => {
              if (!errors.email) return;
              const val = e.target.value.trim();
              if (!val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                const { email: _email, ...rest } = errors;
                setErrors(rest);
              }
            }}
            className="form-input"
          />
        </Field>

        <Field label={dict.form.vehicle}>
          <input id="vehicle" name="vehicle" type="text" placeholder={dict.form.vehiclePlaceholder} className="form-input" />
        </Field>

        <Field label={dict.form.serviceNeeded} className="sm:col-span-2">
          <select
            id="service"
            name="service"
            className="form-input"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="" disabled>
              {dict.form.chooseService}
            </option>
            {dict.services.list.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value={dict.form.otherNotSure}>{dict.form.otherNotSure}</option>
          </select>
        </Field>

        <Field label={dict.form.preferredDate} error={errors.date}>
          <input
            id="date"
            name="date"
            type="date"
            min={today}
            aria-invalid={!!errors.date}
            onChange={(e) => {
              if (errors.date && (!e.target.value || e.target.value >= today)) {
                const { date: _date, ...rest } = errors;
                setErrors(rest);
              }
            }}
            className="form-input"
          />
        </Field>

        <Field label={dict.form.preferredTime}>
          <select id="time" name="time" className="form-input" defaultValue="">
            <option value="" disabled>
              {dict.form.selectTime}
            </option>
            <option value={dict.form.morning}>{dict.form.morning}</option>
            <option value={dict.form.afternoon}>{dict.form.afternoon}</option>
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-[var(--text-strong)]">
          {dict.form.anythingElse}
        </label>
        <textarea id="message" name="message" rows={3} className="form-input resize-y" />
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {dict.form.errorBannerPrefix}{" "}
          <a href={BUSINESS.phone.href} className="font-semibold underline">
            {BUSINESS.phone.display}
          </a>{" "}
          {dict.form.errorBannerSuffix}
        </p>
      )}

      <button type="submit" className="btn btn-primary mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? dict.form.sending : dict.form.submit}
      </button>
      <p className="mt-3 text-center text-sm text-[var(--text)]">{dict.form.footnote}</p>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  // Derive the input id from the child so the label points at it.
  const id = (children as any)?.props?.id as string | undefined;
  return (
    <div className={"flex flex-col" + (className ? " " + className : "")}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[var(--text-strong)]">
        {label}
        {required && <span className="text-[var(--orange-dark)]"> *</span>}
      </label>
      {children}
      {error && (
        <span className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
