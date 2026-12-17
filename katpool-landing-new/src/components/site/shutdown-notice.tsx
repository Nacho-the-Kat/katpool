/**
 * Persistent shutdown notice. Not dismissible: miners need the cutoff date
 * on every landing surface until operations end.
 */
export function ShutdownNotice() {
  return (
    <aside
      aria-label="Kat Pool shutdown notice"
      className="border-b border-amber-200/15 bg-[#1c160c] text-amber-50"
    >
      <div className="mx-auto flex max-w-5xl items-start gap-3.5 px-5 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <div className="hidden w-[4.75rem] shrink-0 flex-col items-center justify-center rounded-lg border border-amber-200/20 bg-amber-200/10 px-2 py-1.5 text-center sm:flex">
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-amber-200/70">
            Closes
          </span>
          <span className="text-sm font-semibold leading-tight tracking-tight text-amber-50">
            Dec 31
          </span>
          <span className="text-[0.6875rem] tabular-nums text-amber-100/70">2026</span>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug tracking-tight text-amber-50 sm:text-[0.9375rem]">
            Switch your miners off Kat Pool
            <span className="sm:hidden"> · closes Dec 31, 2026</span>
          </p>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-amber-100/80 sm:text-sm">
            Kat Pool shuts down operations on December 31, 2026. Rewards already earned will be
            paid automatically on the normal cycle. Miners still pointed at Kat Pool will stop
            being able to submit shares that day. We recommend{" "}
            <a
              href="https://rkstratum.rustykaspa.org/bridges?connect=1"
              className="font-medium text-amber-50 underline decoration-amber-200/50 underline-offset-2 transition hover:decoration-amber-50"
              target="_blank"
              rel="noopener noreferrer"
            >
              RKStratum
            </a>{" "}
            for easy solo mining.
          </p>
        </div>
      </div>
    </aside>
  );
}
