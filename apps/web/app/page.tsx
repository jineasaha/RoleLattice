export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 py-16 sm:px-10">
      <header className="flex items-center gap-3" aria-label="RoleLattice">
        <span
          className="grid size-11 place-items-center rounded-xl bg-brand-900 text-xl font-semibold text-white"
          aria-hidden="true"
        >
          R
        </span>
        <span className="text-xl font-semibold tracking-tight">
          RoleLattice
        </span>
      </header>
      <div className="max-w-2xl space-y-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
          Project foundation
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          A clearer path to your next role.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-slate-600">
          The RoleLattice platform is being built in phases. Job discovery and
          personalised features are coming later.
        </p>
        <div className="rounded-2xl border border-brand-200 bg-white p-5 shadow-sm">
          <p className="font-medium">Phase 0 is in progress</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            This is a setup preview. It contains no job listings or
            recommendation data.
          </p>
        </div>
      </div>
    </main>
  );
}
