import { packs } from "@/config/packs";
import { CurrencyAmount } from "@/components/CurrencyAmount";
import { formatMinutes } from "@/lib/time";

const packStyles = {
  small: "before:bg-amber-300 text-amber-200",
  huge: "before:bg-blue-300 text-blue-200",
  prime: "before:bg-purple-300 text-purple-200",
} as const;

function formatPackXP(xp: number): string {
  if (xp >= 1_000_000) {
    const millions = xp / 1_000_000;
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  return `${xp / 1_000}K`;
}

export function PackInfo() {
  return (
    <section aria-labelledby="pack-info-title" className="mt-16 sm:mt-20">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
            Service reference
          </p>
          <h2
            className="mt-1 text-xl font-semibold tracking-tight text-white"
            id="pack-info-title"
          >
            Our packs
          </h2>
        </div>
        <p className="text-xs text-slate-600">Food included · final service price</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b111d]">
        <div className="grid md:grid-cols-3">
          {packs.map((pack, index) => (
            <article
              className={`relative p-5 before:absolute before:inset-x-5 before:top-0 before:h-px ${packStyles[pack.id]} ${index > 0 ? "border-t border-white/[0.07] md:border-l md:border-t-0" : ""}`}
              key={pack.id}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
                  {pack.name}
                </h3>
                <CurrencyAmount totalWL={pack.priceWL} />
              </div>
              <div className="mt-5 flex items-end justify-between gap-4">
                <p className="text-2xl font-semibold tracking-[-0.04em] text-white tabular-nums">
                  {formatPackXP(pack.xp)}
                  <span className="ml-1.5 text-[10px] font-semibold tracking-[0.12em] text-slate-600">
                    XP
                  </span>
                </p>
                <p className="font-mono text-xs text-slate-500">
                  {formatMinutes(pack.minutes)}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-600">
            Currency scale
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
            <CurrencyAmount totalWL={1} />
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <CurrencyAmount totalWL={100} />
              <span>= 100 WL</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <CurrencyAmount totalWL={10_000} />
              <span>= 100 DL</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
