"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { postAuth, type ApiError } from "../lib/auth";

type Mode =
  "sign-in" | "sign-up" | "forgot-password" | "reset-password" | "verify-email";

export function AuthForm({
  mode,
  token,
  next = "/onboarding",
}: {
  mode: Mode;
  token?: string;
  next?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    setSuccess("");
    if (
      (mode === "sign-up" || mode === "reset-password") &&
      password !== confirm
    ) {
      setFieldErrors({ confirm: ["Passwords do not match"] });
      return;
    }
    if ((mode === "verify-email" || mode === "reset-password") && !token) {
      setError("This link is incomplete. Request a new one.");
      return;
    }
    setPending(true);
    try {
      if (mode === "sign-in") {
        await postAuth("sign-in", { email, password });
        router.push(next);
        router.refresh();
      } else if (mode === "sign-up") {
        await postAuth("sign-up", { email, password });
        setSuccess(
          "Check your inbox for a verification link. For local development, open Mailpit at localhost:8025.",
        );
      } else if (mode === "forgot-password") {
        await postAuth("forgot-password", { email });
        setSuccess(
          "If the account exists, a reset link is on its way. Check Mailpit during local development.",
        );
      } else if (mode === "verify-email") {
        await postAuth("verify-email", { token });
        setSuccess("Email verified. You can sign in now.");
      } else {
        await postAuth("reset-password", { token, password });
        setSuccess("Password changed. Sign in with your new password.");
      }
    } catch (cause) {
      const issue = cause as ApiError;
      setError(issue.message || "Something went wrong. Please try again.");
      setFieldErrors(issue.fieldErrors || {});
    } finally {
      setPending(false);
    }
  }

  const asksEmail =
    mode === "sign-in" || mode === "sign-up" || mode === "forgot-password";
  const asksPassword =
    mode === "sign-in" || mode === "sign-up" || mode === "reset-password";
  const asksConfirm = mode === "sign-up" || mode === "reset-password";
  const label = {
    "sign-in": "Sign in",
    "sign-up": "Create account",
    "forgot-password": "Send reset link",
    "reset-password": "Reset password",
    "verify-email": "Verify email",
  }[mode];
  const inputClass =
    "mt-2 block h-13 w-full rounded-xl border border-brand-900/15 bg-white/85 px-4 text-base text-brand-900 shadow-[0_3px_12px_-8px_rgba(27,54,93,.4)] outline-none transition placeholder:text-slate-500 hover:border-brand-700/45 focus:border-brand-700 focus:ring-3 focus:ring-brand-200 disabled:opacity-60";

  return (
    <>
      <form onSubmit={submit} className="space-y-5" noValidate={false}>
        {asksEmail && (
          <div>
            <label
              htmlFor="email"
              className="text-sm font-semibold text-brand-900"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              className={inputClass}
              placeholder="you@example.com"
            />
            {fieldErrors.email && (
              <p id="email-error" className="mt-2 text-sm text-red-700">
                {fieldErrors.email[0]}
              </p>
            )}
          </div>
        )}
        {asksPassword && (
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="password"
                className="text-sm font-semibold text-brand-900"
              >
                {mode === "reset-password" ? "New password" : "Password"}
              </label>
              {mode === "sign-in" && (
                <Link
                  href="/forgot-password"
                  className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-brand-700"
                >
                  Forgot password?
                </Link>
              )}
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "sign-in" ? "current-password" : "new-password"
                }
                required
                minLength={mode === "sign-in" ? undefined : 12}
                maxLength={128}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={!!fieldErrors.password}
                aria-describedby={
                  fieldErrors.password
                    ? "password-error"
                    : mode !== "sign-in"
                      ? "password-hint"
                      : undefined
                }
                className={`${inputClass} pr-18`}
                placeholder={
                  mode === "sign-in"
                    ? "Enter your password"
                    : "At least 12 characters"
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-2 top-1/2 inline-flex min-h-10 -translate-y-1/2 items-center rounded-lg px-3 text-sm font-semibold text-brand-700 hover:bg-brand-200/40 focus-visible:outline-2 focus-visible:outline-brand-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {mode !== "sign-in" && (
              <p id="password-hint" className="mt-2 text-xs text-slate-500">
                Use 12 or more characters. A unique passphrase works well.
              </p>
            )}
            {fieldErrors.password && (
              <p id="password-error" className="mt-2 text-sm text-red-700">
                {fieldErrors.password[0]}
              </p>
            )}
          </div>
        )}
        {asksConfirm && (
          <div>
            <label
              htmlFor="confirm"
              className="text-sm font-semibold text-brand-900"
            >
              Confirm password
            </label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              aria-invalid={!!fieldErrors.confirm}
              aria-describedby={
                fieldErrors.confirm ? "confirm-error" : undefined
              }
              className={inputClass}
              placeholder="Re-enter your password"
            />
            {fieldErrors.confirm && (
              <p id="confirm-error" className="mt-2 text-sm text-red-700">
                {fieldErrors.confirm[0]}
              </p>
            )}
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {error}
          </p>
        )}
        {success && (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
          >
            {success}
          </p>
        )}
        {!success && (
          <button
            type="submit"
            disabled={pending}
            className="flex min-h-13 w-full cursor-pointer items-center justify-center rounded-xl bg-brand-900 px-5 text-lg font-semibold text-white shadow-[0_14px_25px_-14px_rgba(27,54,93,.75)] transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-wait disabled:opacity-60 motion-reduce:transform-none"
          >
            {pending ? "Please wait…" : label}
          </button>
        )}
      </form>
      <div className="mt-8 border-t border-brand-900/10 pt-7 text-center text-base text-slate-700">
        {mode === "sign-in" ? (
          <>
            New to RoleLattice?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </>
        ) : mode === "sign-up" ? (
          <>
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </>
        ) : (
          <Link
            href="/sign-in"
            className="font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            Back to sign in
          </Link>
        )}
      </div>
    </>
  );
}
