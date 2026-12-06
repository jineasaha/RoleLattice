import type { ReactNode } from "react";
import Link from "next/link";
import { BrandMark } from "./brand-mark";

export function AuthShell({
  children,
  eyebrow,
  title,
  description,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <main className="relative isolate min-h-dvh overflow-hidden bg-[#edf4f9] text-brand-900 [background-image:radial-gradient(circle_at_84%_9%,rgba(160,224,239,.55),transparent_32%),radial-gradient(circle_at_12%_94%,rgba(96,193,229,.18),transparent_35%)] lg:grid lg:grid-cols-[minmax(400px,47%)_1fr]">
      <aside className="relative hidden min-h-dvh overflow-hidden bg-brand-900 p-10 text-white [background-image:radial-gradient(circle_at_76%_17%,rgba(96,193,229,.42),transparent_33%),linear-gradient(145deg,#1B365D_8%,#005A9C_70%,#1B365D)] lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(160,224,239,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(160,224,239,.4)_1px,transparent_1px)] [background-size:84px_84px]"
        />
        <div className="relative z-10 flex items-center justify-between gap-4">
          <BrandMark light />
          <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md">
            A more considered career search
          </span>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[540px] py-16">
          <p className="text-sm uppercase tracking-[.22em] text-brand-200">
            Your next chapter
          </p>
          <h2 className="mt-5 max-w-[500px] text-[clamp(3.5rem,5vw,5.5rem)] leading-[.98] tracking-[-.045em]">
            See the whole{" "}
            <em className="font-normal text-brand-200">picture.</em>
          </h2>
          <p className="mt-7 max-w-[390px] text-lg leading-8 text-white/85">
            Your experience has depth. Build a private space that can eventually
            help you explore roles with more context and clarity.
          </p>
          <div className="relative mt-12 max-w-[480px] rounded-[2rem] border border-white/30 bg-white/12 p-4 shadow-[0_35px_80px_-35px_rgba(3,18,39,.7)] backdrop-blur-xl">
            <div className="rounded-[1.35rem] border border-white/20 bg-white/90 p-6 text-brand-900 shadow-xl">
              <div className="flex items-center justify-between gap-3 border-b border-brand-900/10 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[.2em] text-brand-700">
                    RoleLattice workspace
                  </p>
                  <p className="mt-2 text-xl">A search shaped around you</p>
                </div>
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-200/60 text-xl"
                  aria-hidden="true"
                >
                  ✧
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-brand-900/10 bg-[#f4f9fc] p-4">
                  <p className="text-xs uppercase tracking-[.16em] text-brand-700">
                    01 / Your goals
                  </p>
                  <p className="mt-3 text-base leading-6">
                    Make room for the work that matters to you.
                  </p>
                </div>
                <div className="rounded-xl border border-brand-900/10 bg-[#f4f9fc] p-4">
                  <p className="text-xs uppercase tracking-[.16em] text-brand-700">
                    02 / Clear context
                  </p>
                  <p className="mt-3 text-base leading-6">
                    Know why an opportunity may fit.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-600">
                Illustrative preview. Profile and job discovery features are in
                development.
              </p>
            </div>
          </div>
        </div>
        <p className="relative z-10 text-sm text-white/70">
          Built for candidates. Directed by you.
        </p>
      </aside>
      <section className="relative flex min-w-0 flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-10 xl:px-16">
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <div className="lg:hidden">
            <BrandMark compactOnMobile />
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-brand-900/15 bg-white/65 px-4 text-sm text-brand-900 backdrop-blur-md transition hover:border-brand-700 hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <span aria-hidden="true" className="mr-2">
              ←
            </span>{" "}
            Back to home
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col justify-center py-10 sm:py-16">
          <div className="rounded-[2rem] border border-white/85 bg-white/75 p-6 shadow-[0_24px_80px_-38px_rgba(27,54,93,.4)] backdrop-blur-xl sm:p-10">
            <p className="text-sm uppercase tracking-[.2em] text-brand-700">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-[clamp(2.5rem,4vw,3.5rem)] leading-[1.05] tracking-[-.04em]">
              {title}
            </h1>
            <p className="mt-4 text-lg leading-7 text-slate-700">
              {description}
            </p>
            <div className="mt-8">{children}</div>
          </div>
          <p className="mx-auto mt-6 max-w-md text-center text-sm leading-6 text-slate-600">
            A private workspace for your career decisions. Profile and discovery
            features are coming in later phases.
          </p>
        </div>
      </section>
    </main>
  );
}
