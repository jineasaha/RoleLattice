import Link from "next/link";

export function BrandMark({
  light = false,
  compactOnMobile = false,
}: {
  light?: boolean;
  compactOnMobile?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 rounded-md font-semibold tracking-[-.025em] outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-400 ${light ? "text-white" : "text-brand-900"}`}
      aria-label="RoleLattice home"
    >
      <span
        className={`relative grid size-10 place-items-center rounded-xl border shadow-[0_8px_20px_-12px_rgba(27,54,93,.8)] ${light ? "border-white/40 bg-white/10 backdrop-blur-md" : "border-brand-200 bg-brand-900"}`}
        aria-hidden="true"
      >
        <span className="absolute size-5 rotate-45 border border-brand-400" />
        <span className="absolute size-2 rotate-45 bg-brand-400" />
      </span>
      <span className={`${compactOnMobile ? "hidden sm:inline" : ""} text-xl`}>
        Role
        <span className={light ? "text-brand-200" : "text-brand-700"}>
          Lattice
        </span>
      </span>
    </Link>
  );
}
