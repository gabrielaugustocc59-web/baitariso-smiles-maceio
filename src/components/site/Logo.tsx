export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-primary" />
        <path transform="translate(4 0)" className="fill-primary-foreground" d="M20 18c-5 0-8 4-8 10 0 7 3 11 4 18 1 4 5 4 6 0l2-8c1-3 3-4 4-4s3 1 4 4l2 8c1 4 5 4 6 0 1-7 4-11 4-18 0-6-3-10-8-10-4 0-6 2-8 2s-4-2-8-2z" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-2xl font-bold tracking-[0.12em]">BAITARISO</span>
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.3em] opacity-70">Jacintinho</span>
      </span>
    </span>
  );
}
