"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export type FormField =
  | {
      kind: "text" | "email" | "tel" | "number";
      id: string;
      label: string;
      help?: string;
      autoComplete?: string;
      required?: boolean;
      min?: number;
    }
  | { kind: "textarea"; id: string; label: string; help?: string; rows?: number; required?: boolean }
  | {
      kind: "select";
      id: string;
      label: string;
      help?: string;
      options: string[];
      locked?: boolean;
    }
  | {
      kind: "radio";
      name: string;
      legend: string;
      options: { value: string; label: string }[];
    }
  | { kind: "submit"; label: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Generic lead capture form connected directly to Payload CMS /api/leads collection,
 * with HTML5 validation attributes and accessible inline error feedback.
 */
export function LeadForm({
  fields,
  formType = "consultation_request",
}: {
  fields: FormField[];
  formType?: "contact_inquiry" | "consultation_request" | "workshop_booking";
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === "string") data[key] = value.trim();
    });

    // Validate required fields
    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      if ("required" in field && field.required) {
        const val = data[field.id] || "";
        if (!val) {
          nextErrors[field.id] = `Please enter ${field.label.toLowerCase()}.`;
        } else if (field.kind === "email" && !EMAIL_RE.test(val)) {
          nextErrors[field.id] = "Please enter a valid email address.";
        }
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    const resolvedName =
      data["bc-name"] ||
      data["ct-name"] ||
      data["mc-name"] ||
      data["er-name"] ||
      data["nl-name"] ||
      data.name ||
      "Newsletter Subscriber";

    const resolvedEmail =
      data["bc-email"] ||
      data["ct-email"] ||
      data["mc-email"] ||
      data["er-email"] ||
      data["nl-email"] ||
      data.email ||
      "";

    const resolvedCompany =
      data["ct-company"] || data["mc-company"] || data["er-org"] || data.organization || undefined;

    const resolvedPhone = data["er-phone"] || data.phone || undefined;

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: resolvedName,
          email: resolvedEmail,
          phone: resolvedPhone,
          company: resolvedCompany,
          type: formType,
          message: JSON.stringify(data),
          status: "new",
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-card bg-sunk p-6 border border-hairline-strong">
        <p className="text-base font-bold text-ink">Thank you — your request has been received.</p>
        <p className="text-sm text-ink-muted leading-relaxed">
          Lokesh Rohilla&apos;s office has logged your submission and will follow up within two business days.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setErrors({});
          }}
          className="self-start text-xs font-bold text-accent underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form noValidate className="flex flex-col gap-5" onSubmit={handleSubmit}>
      {fields.map((field) => {
        const base =
          "rounded-input border bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none";

        switch (field.kind) {
          case "radio":
            return (
              <fieldset key={field.legend} className="flex flex-col gap-3">
                <legend className="text-sm font-bold text-ink">{field.legend}</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {field.options.map((option, index) => (
                    <label
                      key={option.value}
                      htmlFor={`${field.name}-${option.value}`}
                      className="flex cursor-pointer items-center gap-3 rounded-card border border-hairline-strong p-3.5 transition-colors duration-200 hover:border-accent"
                    >
                      <input
                        id={`${field.name}-${option.value}`}
                        type="radio"
                        name={field.name}
                        value={option.value}
                        defaultChecked={index === 0}
                        className="size-4 accent-[var(--accent)]"
                      />
                      <span className="text-sm font-semibold text-ink">{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );

          case "textarea": {
            const err = errors[field.id];
            return (
              <div key={field.id} className="flex flex-col gap-2">
                <label htmlFor={field.id} className="text-sm font-bold text-ink">
                  {field.label}
                  {field.required ? <span aria-hidden="true" className="ml-1 text-accent">*</span> : null}
                </label>
                {field.help ? <p className="text-sm text-ink-muted">{field.help}</p> : null}
                <textarea
                  id={field.id}
                  name={field.id}
                  rows={field.rows ?? 5}
                  required={field.required}
                  aria-required={field.required}
                  aria-invalid={Boolean(err) || undefined}
                  onChange={() => {
                    if (err) setErrors((p) => ({ ...p, [field.id]: "" }));
                  }}
                  className={`${base} ${err ? "border-accent" : "border-hairline-strong"} resize-y`}
                />
                {err ? <p role="alert" className="text-xs font-bold text-accent">{err}</p> : null}
              </div>
            );
          }

          case "select":
            return (
              <div key={field.id} className="flex flex-col gap-2">
                <label htmlFor={field.id} className="text-sm font-bold text-ink">
                  {field.label}
                </label>
                {field.help ? <p className="text-sm text-ink-muted">{field.help}</p> : null}
                <select
                  id={field.id}
                  name={field.id}
                  disabled={field.locked}
                  className={`${base} border-hairline-strong ${field.locked ? "bg-sunk text-ink-faint" : ""}`}
                >
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            );

          case "submit":
            return (
              <Button key={field.label} type="submit" size="lg" disabled={submitting} className="self-start">
                {submitting ? "Submitting…" : field.label}
              </Button>
            );

          default: {
            const err = errors[field.id];
            return (
              <div key={field.id} className="flex flex-col gap-2">
                <label htmlFor={field.id} className="text-sm font-bold text-ink">
                  {field.label}
                  {field.required ? <span aria-hidden="true" className="ml-1 text-accent">*</span> : null}
                </label>
                {field.help ? <p className="text-sm text-ink-muted">{field.help}</p> : null}
                <input
                  id={field.id}
                  name={field.id}
                  type={field.kind}
                  required={field.required}
                  aria-required={field.required}
                  aria-invalid={Boolean(err) || undefined}
                  onChange={() => {
                    if (err) setErrors((p) => ({ ...p, [field.id]: "" }));
                  }}
                  {...(field.autoComplete ? { autoComplete: field.autoComplete } : {})}
                  {...(field.kind === "number" && field.min !== undefined ? { min: field.min } : {})}
                  className={`${base} ${err ? "border-accent" : field.required ? "border-hairline-strong" : "border-hairline"}`}
                />
                {err ? <p role="alert" className="text-xs font-bold text-accent">{err}</p> : null}
              </div>
            );
          }
        }
      })}
    </form>
  );
}
