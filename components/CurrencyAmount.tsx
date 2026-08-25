"use client";

import Image from "next/image";
import { useState } from "react";
import {
  splitCurrency,
  type CurrencyDenomination,
} from "@/lib/currency";

type CurrencyAmountProps = {
  totalWL: number;
  prominent?: boolean;
};

const denominationLabels: Record<CurrencyDenomination, string> = {
  BGL: "Blue Gem Lock",
  DL: "Diamond Lock",
  WL: "World Lock",
};

export function CurrencyAmount({
  totalWL,
  prominent = false,
}: CurrencyAmountProps) {
  const [failedImages, setFailedImages] = useState<CurrencyDenomination[]>([]);
  const currencyParts = splitCurrency(totalWL);

  return (
    <span
      className={`inline-grid max-w-full grid-flow-col auto-cols-max items-center gap-x-3 tabular-nums ${
        prominent
          ? "text-[clamp(1.55rem,5vw,2.45rem)] font-bold tracking-[-0.04em] text-white"
          : "text-sm font-semibold text-slate-200"
      }`}
      aria-label={currencyParts
        .map(({ value, denomination }) => `${value} ${denomination}`)
        .join(" ")}
    >
      {currencyParts.map(({ value, denomination }) => {
        const failed = failedImages.includes(denomination);

        return (
          <span className="inline-flex items-center gap-1.5" key={denomination}>
            {failed ? (
              <span
                aria-hidden="true"
                className="grid h-6 min-w-6 place-items-center rounded-md border border-white/15 bg-white/5 px-1 font-mono text-[8px] font-bold tracking-tight text-slate-300"
              >
                {denomination}
              </span>
            ) : (
              <Image
                alt={`${denominationLabels[denomination]} icon`}
                className={`${prominent ? "size-8" : "size-6"} shrink-0 object-contain [image-rendering:pixelated]`}
                height={prominent ? 32 : 24}
                onError={() =>
                  setFailedImages((current) =>
                    current.includes(denomination)
                      ? current
                      : [...current, denomination],
                  )
                }
                src={`/currency/${denomination.toLowerCase()}.png`}
                title={denominationLabels[denomination]}
                unoptimized
                width={prominent ? 32 : 24}
              />
            )}
            <span>{value}</span>
            <span className="sr-only">
              {denomination}
            </span>
          </span>
        );
      })}
    </span>
  );
}
