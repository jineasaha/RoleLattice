"use client";

import { useState, type FormEvent } from "react";

export function LandingSearch() {
  const [notice, setNotice] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
  }
  return (
    <div>
      <form
        onSubmit={submit}
        className="grid gap-3 rounded-[1.5rem] border border-white/90 bg-white/75 p-3 shadow-[0_22px_55px_-30px_rgba(27,54,93,.4)] backdrop-blur-xl sm:grid-cols-[1fr_180px_auto] sm:items-end"
      >
        <div>
          <label
            htmlFor="role-search"
            className="ml-2 text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Role or skill
          </label>
          <input
            id="role-search"
            type="search"
            placeholder="Python backend, data science…"
            className="mt-1 h-11 w-full rounded-lg bg-white/70 px-3 text-base text-brand-900 outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          />
        </div>
        <div>
          <label
            htmlFor="location-search"
            className="ml-2 text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Location
          </label>
          <input
            id="location-search"
            type="text"
            placeholder="India or remote"
            className="mt-1 h-11 w-full rounded-lg bg-white/70 px-3 text-base text-brand-900 outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          />
        </div>
        <button
          type="submit"
          className="min-h-11 cursor-pointer rounded-xl bg-brand-900 px-5 text-base font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          Preview search
        </button>
      </form>
      <p role="status" className="mt-3 min-h-5 text-sm text-slate-600">
        {notice
          ? "The live job catalog is coming in the next phase. Create an account to prepare your workspace."
          : "Preview only — no live job data is connected yet."}
      </p>
    </div>
  );
}
