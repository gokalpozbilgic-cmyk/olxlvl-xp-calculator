export type CurrencyDenomination = "BGL" | "DL" | "WL";

export type CurrencyPart = {
  denomination: CurrencyDenomination;
  value: number;
};

const WL_PER_DL = 100;
const WL_PER_BGL = 10_000;

export function splitCurrency(totalWL: number): CurrencyPart[] {
  if (!Number.isSafeInteger(totalWL) || totalWL < 0) {
    throw new RangeError("Currency must be a non-negative whole number of WL.");
  }

  const parts: CurrencyPart[] = [];
  const bgl = Math.floor(totalWL / WL_PER_BGL);
  const remainingAfterBGL = totalWL % WL_PER_BGL;
  const dl = Math.floor(remainingAfterBGL / WL_PER_DL);
  const wl = remainingAfterBGL % WL_PER_DL;

  if (bgl > 0) parts.push({ denomination: "BGL", value: bgl });
  if (dl > 0) parts.push({ denomination: "DL", value: dl });
  if (wl > 0 || parts.length === 0) parts.push({ denomination: "WL", value: wl });

  return parts;
}

export function formatCurrency(totalWL: number): string {
  return splitCurrency(totalWL)
    .map(({ value, denomination }) => `${value} ${denomination}`)
    .join(" ");
}
