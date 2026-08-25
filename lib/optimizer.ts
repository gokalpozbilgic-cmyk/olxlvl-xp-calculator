import { packs, type PackId } from "@/config/packs";

export type PackCounts = Record<`${PackId}Count`, number>;

export type PackCombination = PackCounts & {
  totalXP: number;
  extraXP: number;
  totalPriceWL: number;
  totalMinutes: number;
};

export type OptimizationResult = {
  fastest: PackCombination;
  cheapest: PackCombination;
};

const small = packs.find((pack) => pack.id === "small")!;
const huge = packs.find((pack) => pack.id === "huge")!;
const prime = packs.find((pack) => pack.id === "prime")!;

export function compareFastestCombinations(
  a: PackCombination,
  b: PackCombination,
): number {
  return (
    a.totalMinutes - b.totalMinutes ||
    a.totalPriceWL - b.totalPriceWL ||
    a.extraXP - b.extraXP ||
    a.primeCount - b.primeCount ||
    a.hugeCount - b.hugeCount ||
    a.smallCount - b.smallCount
  );
}

export function compareCheapestCombinations(
  a: PackCombination,
  b: PackCombination,
): number {
  return (
    a.totalPriceWL - b.totalPriceWL ||
    a.totalMinutes - b.totalMinutes ||
    a.extraXP - b.extraXP ||
    a.primeCount - b.primeCount ||
    a.hugeCount - b.hugeCount ||
    a.smallCount - b.smallCount
  );
}

function createCombination(
  requiredXP: number,
  smallCount: number,
  hugeCount: number,
  primeCount: number,
): PackCombination {
  const totalXP =
    smallCount * small.xp + hugeCount * huge.xp + primeCount * prime.xp;

  return {
    smallCount,
    hugeCount,
    primeCount,
    totalXP,
    extraXP: totalXP - requiredXP,
    totalPriceWL:
      smallCount * small.priceWL +
      hugeCount * huge.priceWL +
      primeCount * prime.priceWL,
    totalMinutes:
      smallCount * small.minutes +
      hugeCount * huge.minutes +
      primeCount * prime.minutes,
  };
}

export function optimizePacks(requiredXP: number): OptimizationResult {
  if (!Number.isSafeInteger(requiredXP) || requiredXP <= 0) {
    throw new RangeError("Required XP must be a positive whole number.");
  }

  const maxSmall = Math.ceil(requiredXP / small.xp);
  const maxHuge = Math.ceil(requiredXP / huge.xp);
  const maxPrime = Math.ceil(requiredXP / prime.xp);
  let fastest: PackCombination | undefined;
  let cheapest: PackCombination | undefined;

  for (let primeCount = 0; primeCount <= maxPrime; primeCount += 1) {
    for (let hugeCount = 0; hugeCount <= maxHuge; hugeCount += 1) {
      for (let smallCount = 0; smallCount <= maxSmall; smallCount += 1) {
        const candidate = createCombination(
          requiredXP,
          smallCount,
          hugeCount,
          primeCount,
        );

        if (candidate.totalXP < requiredXP) continue;
        if (
          !fastest ||
          compareFastestCombinations(candidate, fastest) < 0
        ) {
          fastest = candidate;
        }
        if (
          !cheapest ||
          compareCheapestCombinations(candidate, cheapest) < 0
        ) {
          cheapest = candidate;
        }
      }
    }
  }

  if (!fastest || !cheapest) {
    throw new Error("No valid pack combination was found.");
  }

  return { fastest, cheapest };
}

export function combinationsMatch(
  a: PackCombination,
  b: PackCombination,
): boolean {
  return (
    a.smallCount === b.smallCount &&
    a.hugeCount === b.hugeCount &&
    a.primeCount === b.primeCount
  );
}
