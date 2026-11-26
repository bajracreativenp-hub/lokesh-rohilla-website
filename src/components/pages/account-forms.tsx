"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { PendingNote } from "@/components/ui/layout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AccountForms() {
  const [submittedForm, setSubmittedForm] = useState<string | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateAndSubmit = (
    formId: string,
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    if (formId === "reset") {
      const email = String(fd.get("reset-email") || "").trim();
      if (!EMAIL_RE.test(email)) {
        nextErrors["reset-email"] = "Please enter a valid email address.";
      }
    } else if (formId === "login") {
      const email = String(fd.get("login-email") || "").trim();
      const pass = String(fd.get("login-password") || "");
      if (!EMAIL_RE.test(email)) nextErrors["login-email"] = "Please enter a valid email address.";
      if (!pass) nextErrors["login-password"] = "Please enter your password.";
    } else {
      const name = String(fd.get("signup-name") || "").trim();
      const email = String(fd.get("signup-email") || "").trim();
      const pass = String(fd.get("signup-password") || "");
      if (!name) nextErrors["signup-name"] = "Please enter your full name.";
      if (!EMAIL_RE.test(email)) nextErrors["signup-email"] = "Please enter a valid email address.";
      if (pass.length < 6) nextErrors["signup-password"] = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmittedForm(formId);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Sign In / Password Reset Card */}
      <section
        aria-label={forgotMode ? "Reset password" : "Sign in"}
        className="flex flex-col gap-6 rounded-panel bg-surface p-7 md:p-10"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-display-4">{forgotMode ? "Reset password" : "Sign in"}</h2>
          {forgotMode ? (
            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setSubmittedForm(null);
                setErrors({});
              }}
              className="text-xs font-bold text-accent underline underline-offset-4"
            >
              Back to Sign in
            </button>
          ) : null}
        </div>

        {submittedForm === "login" || submittedForm === "reset" ? (
          <div role="status" className="flex flex-col gap-3 rounded-card bg-sunk p-5 border border-hairline-strong">
            <p className="text-sm font-bold text-ink">
              {submittedForm === "reset"
                ? "Password reset instructions sent."
                : "Verification link sent to your email."}
            </p>
            <p className="text-xs leading-relaxed text-ink-muted">
              Check your inbox for a one-time link to continue. Need immediate assistance with an
              order or cohort seat? Email connect@lokeshrohilla.com.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedForm(null);
                setForgotMode(false);
              }}
              className="self-start text-xs font-bold text-accent underline underline-offset-4"
            >
              Return to Sign in
            </button>
          </div>
        ) : forgotMode ? (
          <form
            noValidate
            className="flex flex-col gap-4"
            onSubmit={(e) => validateAndSubmit("reset", e)}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="reset-email" className="text-sm font-bold text-ink">
                Registered Email <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="reset-email"
                name="reset-email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["reset-email"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["reset-email"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["reset-email"]}
                </p>
              ) : null}
            </div>
            <Button type="submit" className="mt-2 self-start">
              Send reset link
            </Button>
          </form>
        ) : (
          <form
            noValidate
            className="flex flex-col gap-4"
            onSubmit={(e) => validateAndSubmit("login", e)}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="login-email" className="text-sm font-bold text-ink">
                Email <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="login-email"
                name="login-email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["login-email"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["login-email"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["login-email"]}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="login-password" className="text-sm font-bold text-ink">
                  Password <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setErrors({});
                  }}
                  className="text-xs font-bold text-accent underline underline-offset-4 hover:opacity-80"
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="login-password"
                name="login-password"
                type="password"
                autoComplete="current-password"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["login-password"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["login-password"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["login-password"]}
                </p>
              ) : null}
            </div>

            <Button type="submit" className="mt-2 self-start">
              Sign in
            </Button>
          </form>
        )}

        <PendingNote>
          Access your registered masterclasses, saved workbooks, and cohort schedules.
        </PendingNote>
      </section>

      {/* Sign Up Card */}
      <section
        aria-label="Create an account"
        className="flex flex-col gap-6 rounded-panel bg-surface p-7 md:p-10"
      >
        <h2 className="text-display-4">Create an account</h2>

        {submittedForm === "signup" ? (
          <div role="status" className="flex flex-col gap-3 rounded-card bg-sunk p-5 border border-hairline-strong">
            <p className="text-sm font-bold text-ink">Account registration received.</p>
            <p className="text-xs leading-relaxed text-ink-muted">
              Please check your inbox to verify your email address. For immediate help with an order
              or cohort enrollment, email connect@lokeshrohilla.com.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedForm(null)}
              className="self-start text-xs font-bold text-accent underline underline-offset-4"
            >
              Back to form
            </button>
          </div>
        ) : (
          <form
            noValidate
            className="flex flex-col gap-4"
            onSubmit={(e) => validateAndSubmit("signup", e)}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="signup-name" className="text-sm font-bold text-ink">
                Full name <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="signup-name"
                name="signup-name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["signup-name"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["signup-name"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["signup-name"]}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="signup-email" className="text-sm font-bold text-ink">
                Email <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="signup-email"
                name="signup-email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["signup-email"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["signup-email"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["signup-email"]}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="signup-password" className="text-sm font-bold text-ink">
                Password <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="signup-password"
                name="signup-password"
                type="password"
                autoComplete="new-password"
                required
                aria-required="true"
                aria-invalid={Boolean(errors["signup-password"]) || undefined}
                className="rounded-input border border-hairline-strong bg-canvas px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              {errors["signup-password"] ? (
                <p role="alert" className="text-xs font-bold text-accent">
                  {errors["signup-password"]}
                </p>
              ) : null}
            </div>

            <Button type="submit" className="mt-2 self-start">
              Create account
            </Button>
          </form>
        )}

        <PendingNote>
          Create a member profile to link event registrations, digital workbooks, and cohort updates.
        </PendingNote>
      </section>
    </div>
  );
}
