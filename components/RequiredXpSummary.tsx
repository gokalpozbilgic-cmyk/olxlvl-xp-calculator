type RequiredXpSummaryProps = {
  currentLevel: number;
  targetLevel: number;
  requiredXP: number;
};

export function RequiredXpSummary({
  currentLevel,
  targetLevel,
  requiredXP,
}: RequiredXpSummaryProps) {
  return (
    <section
      aria-labelledby="required-xp-title"
      className="relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.045] px-5 py-5 sm:px-7 sm:py-6"
    >
      <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/70 to-transparent" />
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
            Level {currentLevel} <span aria-hidden="true">→</span> {targetLevel}
          </p>
          <h2
            className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400"
            id="required-xp-title"
          >
            XP Required
          </h2>
        </div>
        <p className="max-w-full break-words text-[clamp(2rem,7vw,3.5rem)] font-semibold leading-none tracking-[-0.055em] text-white tabular-nums">
          {requiredXP.toLocaleString("en-US")}
          <span className="ml-2 text-[0.36em] font-semibold tracking-[0.08em] text-cyan-300">
            XP
          </span>
        </p>
      </div>
    </section>
  );
}
