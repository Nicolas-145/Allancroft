import { useState } from "react";
import { BUSINESS, formEndpoint } from "../data/site";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import type { Locale } from "../i18n/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface Props {
  lang: Locale;
}

/**
 * Compact 3-field callback request, separate from the full AppointmentForm
 * further down the page. Same Formspree endpoint; a hidden formType field
 * tells the two apart in the notification email.
 */
export default function HeroCallbackForm({ lang }: Props) {
  const dict = lang === "fr" ? fr : en;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");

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
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-5 text-center" role="status" aria-live="polite">
        <div className="icon-chip mx-auto mb-3 !h-11 !w-11 !bg-[var(--green)]/15 !text-[var(--green)]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-[var(--text-strong)]">{dict.heroForm.successBody}</p>
      </div>
    );
  }

  return (
    <form className="card p-5 sm:p-6 lg:p-8" onSubmit={handleSubmit} noValidate>
      {/* Honeypot, visually hidden, off-screen, not announced. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="hero-company">{dict.form.companyHoneypot}</label>
        <input id="hero-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="formType" value="Hero Callback" />

      <div className="grid gap-3.5 lg:gap-4">
        <Field id="hero-name" label={dict.form.name} required error={errors.name}>
          <input
            id="hero-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            className="form-input lg:!py-3.5 lg:!text-base"
          />
        </Field>

        <Field id="hero-phone" label={dict.form.phone} required error={errors.phone}>
          <input
            id="hero-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors.phone}
            className="form-input lg:!py-3.5 lg:!text-base"
          />
        </Field>

        <Field id="hero-issue" label={dict.heroForm.issueLabel}>
          <select id="hero-issue" name="issue" className="form-input lg:!py-3.5 lg:!text-base" defaultValue="">
            <option value="" disabled>
              {dict.heroForm.chooseIssue}
            </option>
            {dict.heroForm.issueOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {dict.form.errorBannerPrefix}{" "}
          <a href={BUSINESS.phone.href} className="font-semibold underline">
            {BUSINESS.phone.display}
          </a>{" "}
          {dict.form.errorBannerSuffix}
        </p>
      )}

      <button type="submit" className="btn btn-primary mt-4 w-full lg:!mt-5 lg:!min-h-14 lg:!text-lg" disabled={status === "submitting"}>
        {status === "submitting" ? dict.form.sending : dict.heroForm.submit}
      </button>
    </form>
  );
}

function Field({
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
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-[var(--text-strong)] lg:text-base">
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
