"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandMark } from "./brand-mark";
import { postAuth } from "../lib/auth";

export function OnboardingWait() {
  const router = useRouter();
  const [email, setEmail] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  useEffect(() => {
    fetch("/api/v1/auth/me", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) {
          router.replace("/sign-in?next=/onboarding");
          return;
        }
        if (!response.ok) {
          setFailed(true);
          return;
        }
        const data = await response.json();
        setEmail(data.user.email);
      })
      .catch(() => setFailed(true));
  }, [router]);
  async function signOut() {
    setPending(true);
    try {
      await postAuth("sign-out", {});
      router.replace("/");
      router.refresh();
    } catch {
      setFailed(true);
      setPending(false);
    }
  }
  return (
    <main className="min-h-screen bg-canvas px-5 py-8 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <BrandMark />
        <div className="mt-20 max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">
            Your private workspace
          </p>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            You’re on your way.
          </h1>
          {email ? (
            <p className="mt-5 leading-7 text-slate-600">
              Signed in as <strong>{email}</strong>. Profile setup is part of
              the next phase. Your account is ready, and no profile or job data
              has been invented.
            </p>
          ) : failed ? (
            <p role="alert" className="mt-5 text-red-700">
              We couldn’t load your account. Refresh the page or try signing in
              again.
            </p>
          ) : (
            <p role="status" className="mt-5 text-slate-600">
              Loading your account…
            </p>
          )}
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-xl bg-brand-700 px-5 font-semibold text-white hover:bg-brand-900"
            >
              Back to home
            </Link>
            <button
              type="button"
              onClick={signOut}
              disabled={pending || !email}
              className="min-h-11 rounded-xl border border-slate-300 px-5 font-semibold text-brand-900 hover:bg-slate-50 disabled:opacity-60"
            >
              {pending ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
