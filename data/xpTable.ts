export const MIN_LEVEL = 1;
export const MAX_LEVEL = 125;
export const LEVEL_125_TOTAL_XP = 32_174_900;

/**
 * BUYLVL's 124 adjacent-level outputs were checked through its public UI.
 * Every transition matches 50 × (currentLevel² + 2).
 * Index 0 and Level 125 are intentionally zero because they have no usable
 * "current level to next level" transition in this calculator.
 */
export const XP_TO_NEXT_LEVEL: readonly number[] = Object.freeze(
  Array.from({ length: MAX_LEVEL + 1 }, (_, level) =>
    level >= MIN_LEVEL && level < MAX_LEVEL
      ? 50 * (level ** 2 + 2)
      : 0,
  ),
);

/** Cumulative XP threshold keyed by level; cumulativeXP[1] is zero. */
export const cumulativeXP: readonly number[] = Object.freeze(
  XP_TO_NEXT_LEVEL.reduce<number[]>((thresholds, transitionXP, level) => {
    if (level >= MIN_LEVEL && level < MAX_LEVEL) {
      thresholds[level + 1] = thresholds[level] + transitionXP;
    }
    return thresholds;
  }, Array.from({ length: MAX_LEVEL + 1 }, () => 0)),
);

if (cumulativeXP[MAX_LEVEL] !== LEVEL_125_TOTAL_XP) {
  throw new Error("Growtopia XP checksum failed.");
}
