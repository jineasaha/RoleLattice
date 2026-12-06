import Link from "next/link";
import { BrandMark } from "../components/brand-mark";
import { LandingSearch } from "../components/landing-search";

const benefits = [
  {
    number: "01",
    title: "Search beyond exact titles",
    text: "Describe the work you want to do. RoleLattice is being designed to connect skills, interests and job language.",
  },
  {
    number: "02",
    title: "Make your preferences count",
    text: "A profile you control will help organise relevant opportunities around your goals and practical constraints.",
  },
  {
    number: "03",
    title: "Understand every suggestion",
    text: "Future recommendations will show the listing evidence behind them, including what remains unknown.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eef5fa] text-brand-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:text-brand-900"
      >
        Skip to content
      </a>
      <header className="relative z-10 border-b border-white/70 bg-white/75 shadow-[0_10px_35px_-28px_rgba(27,54,93,.65)] backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
        >
          <BrandMark compactOnMobile />
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a
              href="#explore"
              className="rounded-md transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              Explore jobs
            </a>
            <a
              href="#how-it-works"
              className="rounded-md transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              How it works
            </a>
            <Link
              href="/sign-in"
              className="rounded-md transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              Sign in
            </Link>
          </div>
          <Link
            href="/sign-in"
            className="ml-auto inline-flex min-h-11 items-center rounded-lg px-2 text-base text-brand-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-brand-700 md:hidden"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-900 px-3 text-sm font-semibold text-white shadow-[0_9px_20px_-12px_rgba(27,54,93,.8)] transition hover:bg-brand-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:px-5 sm:text-base"
          >
            <span className="sm:hidden">Get started</span>
            <span className="hidden sm:inline">Find my next role</span>{" "}
            <span className="ml-2" aria-hidden="true">
              ↗
            </span>
          </Link>
        </nav>
      </header>
      <main id="main-content">
        <section className="relative isolate overflow-hidden bg-brand-900 text-white [background-image:radial-gradient(circle_at_75%_20%,rgba(96,193,229,.39),transparent_28%),radial-gradient(circle_at_16%_84%,rgba(0,90,156,.5),transparent_34%),linear-gradient(125deg,#102842_0%,#1B365D_52%,#005A9C_100%)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(160,224,239,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(160,224,239,.5)_1px,transparent_1px)] [background-size:96px_96px]"
            aria-hidden="true"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-30 top-12 size-[520px] rounded-full border border-white/10 shadow-[0_0_0_70px_rgba(255,255,255,.025),0_0_0_150px_rgba(255,255,255,.018)]"
          />
          <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-28">
            <div className="lg:col-span-7">
              <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-brand-200/35 bg-white/10 px-4 py-2 text-sm uppercase tracking-[.13em] text-brand-200 backdrop-blur-md">
                <span className="size-2 rounded-full bg-brand-400" /> Career
                discovery, thoughtfully built
              </p>
              <h1 className="max-w-3xl text-[clamp(3.25rem,5.8vw,5.6rem)] leading-[.99] tracking-[-.05em]">
                Your next role starts with the{" "}
                <em className="font-normal text-brand-200">whole story.</em>
              </h1>
              <p className="mt-8 max-w-xl text-xl leading-8 text-white/85">
                A more thoughtful space for career discovery, designed to see
                beyond a job title and make every next step feel clearer.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/sign-up"
                  className="inline-flex min-h-13 items-center rounded-xl bg-white px-6 text-lg font-semibold text-brand-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none"
                >
                  Create your account{" "}
                  <span className="ml-3" aria-hidden="true">
                    →
                  </span>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-13 items-center rounded-xl border border-white/35 bg-white/5 px-6 text-lg text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-7 border-l border-brand-200/70 pl-4 text-sm tracking-wide text-white/75">
                Private by design &nbsp;·&nbsp; You stay in control
                &nbsp;·&nbsp; No auto-apply
              </p>
            </div>
            <div className="relative lg:col-span-5">
              <div
                className="absolute -inset-5 rounded-[2rem] bg-brand-400/15 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative rotate-[-1deg] rounded-[2rem] border border-white/35 bg-white/12 p-3 shadow-[0_35px_90px_-28px_rgba(4,22,45,.8)] backdrop-blur-xl transition-transform duration-300 hover:rotate-0 motion-reduce:transform-none sm:p-5">
                <div className="rounded-[1.4rem] bg-[#f8fbfd] p-5 text-brand-900 shadow-inner sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">
                        Discovery preview
                      </p>
                      <p className="mt-2 text-lg font-semibold">
                        A search with more context
                      </p>
                    </div>
                    <span className="rounded-full border border-brand-400/30 bg-brand-200/40 px-3 py-1 text-xs font-bold text-brand-900">
                      Illustrative demo
                    </span>
                  </div>
                  <div className="mt-6 rounded-xl border border-brand-900/10 bg-[#eaf4f9] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Your search
                    </p>
                    <p className="mt-1 font-medium">
                      Junior backend roles using Python
                    </p>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-brand-900/10 bg-white p-4 shadow-[0_10px_20px_-18px_rgba(27,54,93,.6)]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold">Backend Engineer</p>
                          <p className="mt-1 text-sm text-slate-500">
                            Example company · Remote
                          </p>
                        </div>
                        <span className="rounded-full bg-brand-200/50 px-2 py-1 text-xs font-semibold text-brand-900">
                          Demo
                        </span>
                      </div>
                      <p className="mt-4 border-l-2 border-brand-400 pl-3 text-sm leading-6 text-slate-600">
                        Example reason: Python and API experience appear in the
                        listing.
                      </p>
                    </div>
                    <div className="rounded-xl border border-brand-900/10 bg-white p-4 shadow-[0_10px_20px_-18px_rgba(27,54,93,.6)]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold">Platform Developer</p>
                          <p className="mt-1 text-sm text-slate-500">
                            Sample employer · Hybrid
                          </p>
                        </div>
                        <span className="rounded-full bg-brand-200/50 px-2 py-1 text-xs font-semibold text-brand-900">
                          Demo
                        </span>
                      </div>
                      <p className="mt-4 border-l-2 border-brand-400 pl-3 text-sm leading-6 text-slate-600">
                        Example reason: PostgreSQL and service design align with
                        the role.
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    These are fictional examples. No live listings are available
                    in this phase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="explore"
          className="relative mx-auto max-w-[1280px] px-5 py-22 sm:px-8 lg:px-12 lg:py-30"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-brand-700">
                Search, with context
              </p>
              <h2 className="mt-4 max-w-lg text-4xl leading-[1.08] tracking-[-.035em] sm:text-5xl">
                Start with what you want to do.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
                The discovery catalog is the next product milestone. This search
                preview shows how roles and locations will be entered.
              </p>
            </div>
            <div className="lg:col-span-6">
              <LandingSearch />
            </div>
          </div>
          <div className="mt-18 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="group rounded-[1.5rem] border border-white/90 bg-white/70 p-7 shadow-[0_18px_45px_-32px_rgba(27,54,93,.55)] backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_-28px_rgba(27,54,93,.4)] motion-reduce:transform-none sm:p-8"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full border border-brand-400/40 bg-brand-200/25 text-sm font-bold text-brand-700">
                  {benefit.number} /
                </span>
                <h3 className="mt-8 text-2xl leading-7 tracking-tight">
                  {benefit.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-700">
                  {benefit.text}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="how-it-works"
          className="border-y border-brand-900/5 bg-white/70 py-22 lg:py-30"
        >
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-brand-700">
                A simple path forward
              </p>
              <h2 className="mt-4 text-4xl leading-[1.08] tracking-[-.035em] sm:text-5xl">
                A search shaped around you.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-700">
                Build your account now. Profile setup and the live catalog will
                arrive in subsequent phases.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  n: "01",
                  title: "Create an account",
                  body: "Verify your email and open your private workspace.",
                },
                {
                  n: "02",
                  title: "Share your goals",
                  body: "Add skills and preferences when profile setup launches.",
                },
                {
                  n: "03",
                  title: "Explore with evidence",
                  body: "Review current listings and clear reasons when discovery launches.",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="rounded-2xl border border-brand-900/10 bg-[#f6fafc] p-5 shadow-[0_14px_30px_-26px_rgba(27,54,93,.5)] sm:p-6"
                >
                  <p className="text-sm tracking-[.16em] text-brand-700">
                    {step.n} /
                  </p>
                  <h3 className="mt-10 text-xl leading-6">{step.title}</h3>
                  <p className="mt-4 text-base leading-7 text-slate-700">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          id="privacy"
          className="mx-auto max-w-[1280px] px-5 py-22 sm:px-8 lg:px-12 lg:py-30"
        >
          <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-white/20 bg-brand-900 px-7 py-12 text-white shadow-[0_30px_70px_-35px_rgba(27,54,93,.65)] [background-image:radial-gradient(circle_at_93%_9%,rgba(96,193,229,.35),transparent_28%),linear-gradient(120deg,#1B365D,#005A9C)] sm:px-12 lg:grid-cols-12 lg:items-center lg:px-16 lg:py-16">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-brand-200">
                Your search belongs to you
              </p>
              <h2 className="mt-4 text-4xl leading-[1.08] tracking-[-.03em]">
                A private space for a personal decision.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
                Your account is for your career search. Future recommendations
                will use information you confirm, and applying to a job will
                always be your choice.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/sign-up"
                className="inline-flex min-h-12 items-center rounded-xl bg-white px-6 font-semibold text-brand-900 transition hover:bg-brand-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get started{" "}
                <span className="ml-3" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-7 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <BrandMark />
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            <a href="#how-it-works" className="hover:text-brand-700">
              How it works
            </a>
            <a href="#privacy" className="hover:text-brand-700">
              Privacy approach
            </a>
            <Link href="/sign-in" className="hover:text-brand-700">
              Sign in
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} RoleLattice · Early development preview
          </p>
        </div>
      </footer>
    </div>
  );
}
