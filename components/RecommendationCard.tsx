"use client";

import { useEffect, useRef, useState } from "react";
import { packs } from "@/config/packs";
import { CurrencyAmount } from "@/components/CurrencyAmount";
import { formatCurrency } from "@/lib/currency";
import type { PackCombination } from "@/lib/optimizer";
import { formatMinutes } from "@/lib/time";

type RecommendationCardProps = {
  combination: PackCombination;
  currentLevel: number;
  requiredXP: number;
  targetLevel: number;
  type: "fastest" | "cheapest";
  sharedWinner?: boolean;
};

const cardStyles = {
  fastest: {
    accent: "text-cyan-300",
    border: "border-cyan-300/20",
    badge: "border-cyan-300/25 bg-cyan-300/10 text-cyan-200",
    glow: "bg-cyan-300/8",
    icon: "⚡",
    kicker: "Lowest completion time",
  },
  cheapest: {
    accent: "text-emerald-300",
    border: "border-emerald-300/20",
    badge: "border-emerald-300/25 bg-emerald-300/10 text-emerald-200",
    glow: "bg-emerald-300/8",
    icon: "◇",
    kicker: "Lowest service cost",
  },
} as const;

const packAccentClasses = {
  amber: "border-amber-300/15 bg-amber-300/[0.06] text-amber-200",
  blue: "border-blue-300/15 bg-blue-300/[0.06] text-blue-200",
  purple: "border-purple-300/15 bg-purple-300/[0.06] text-purple-200",
} as const;

export function RecommendationCard({
  combination,
  currentLevel,
  requiredXP,
  targetLevel,
  type,
  sharedWinner = false,
}: RecommendationCardProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const styles = cardStyles[type];
  const title = type.toUpperCase();
  const selectedPacks = [...packs]
    .reverse()
    .map((pack) => ({
      ...pack,
      count: combination[`${pack.id}Count`],
    }))
    .filter((pack) => pack.count > 0);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  async function copyResult() {
    const breakdown = selectedPacks
      .map((pack) => `${pack.count}x ${pack.name}`)
      .join("\n");
    const text = `${title} XP SERVICE\n\nLevel ${currentLevel} → ${targetLevel}\nRequired XP: ${requiredXP.toLocaleString("en-US")}\n\n${breakdown}\n\nXP Delivered: ${combination.totalXP.toLocaleString("en-US")}\nExtra XP: ${combination.extraXP.toLocaleString("en-US")}\nTime: ${formatMinutes(combination.totalMinutes)}\nPrice: ${formatCurrency(combination.totalPriceWL)}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopyStatus("idle"), 1800);
  }

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border bg-[#0d1422] p-5 shadow-xl shadow-black/20 sm:p-7 ${styles.border}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-20 -top-20 size-52 rounded-full blur-3xl ${styles.glow}`}
      />
      <div className="relative">
        <header className="flex items-start justify-between gap-4">
          <div>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-bold tracking-[0.15em] ${styles.badge}`}
            >
              <span aria-hidden="true">{styles.icon}</span>
              {title}
            </div>
            <p className="mt-3 text-sm text-slate-500">{styles.kicker}</p>
          </div>
          <span
            aria-hidden="true"
            className={`font-mono text-3xl font-light opacity-60 ${styles.accent}`}
          >
            {type === "fastest" ? "01" : "02"}
          </span>
        </header>

        <div className="mt-7">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            Total price
          </p>
          <CurrencyAmount prominent totalWL={combination.totalPriceWL} />
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.07] bg-black/15 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              Service time
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-white tabular-nums">
              {formatMinutes(combination.totalMinutes)}
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-black/15 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              Extra XP
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-white tabular-nums">
              {combination.extraXP.toLocaleString("en-US")}
            </p>
          </div>
        </div>

        <div className="mt-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            Pack breakdown
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {selectedPacks.map((pack) => (
              <div
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 ${packAccentClasses[pack.accent]}`}
                key={pack.id}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  {pack.name}
                </span>
                <span className="text-xl font-bold tabular-nums">
                  <span className="mr-1 text-xs font-medium opacity-60">×</span>
                  {pack.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/[0.07] pt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              XP delivered
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-200 tabular-nums">
              {combination.totalXP.toLocaleString("en-US")} XP
            </p>
          </div>
          <button
            className="min-w-28 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
            onClick={copyResult}
            type="button"
          >
            {copyStatus === "copied"
              ? "Copied"
              : copyStatus === "failed"
                ? "Copy failed"
                : "Copy Result"}
          </button>
        </div>

        {sharedWinner ? (
          <p className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-xs leading-5 text-slate-500">
            This combination is both the fastest and cheapest option.
          </p>
        ) : null}
      </div>
    </article>
  );
}
