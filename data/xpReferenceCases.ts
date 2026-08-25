export type XPReferenceCase = {
  currentLevel: number;
  currentXP: number;
  targetLevel: number;
  expectedXP: number;
};

/**
 * Independently observed through BUYLVL's public calculator on 2026-08-25.
 * These range checks are separate from the 124 adjacent-level observations
 * used to validate the complete progression formula.
 */
export const xpReferenceCases: readonly XPReferenceCase[] = [
  { currentLevel: 1, currentXP: 0, targetLevel: 10, expectedXP: 15_150 },
  { currentLevel: 1, currentXP: 0, targetLevel: 20, expectedXP: 125_400 },
  { currentLevel: 1, currentXP: 0, targetLevel: 30, expectedXP: 430_650 },
  { currentLevel: 1, currentXP: 0, targetLevel: 40, expectedXP: 1_030_900 },
  { currentLevel: 1, currentXP: 0, targetLevel: 50, expectedXP: 2_026_150 },
  { currentLevel: 1, currentXP: 0, targetLevel: 75, expectedXP: 6_898_650 },
  { currentLevel: 1, currentXP: 0, targetLevel: 100, expectedXP: 16_427_400 },
  { currentLevel: 1, currentXP: 0, targetLevel: 125, expectedXP: 32_174_900 },
  { currentLevel: 10, currentXP: 0, targetLevel: 20, expectedXP: 110_250 },
  { currentLevel: 20, currentXP: 0, targetLevel: 30, expectedXP: 305_250 },
  { currentLevel: 30, currentXP: 0, targetLevel: 40, expectedXP: 600_250 },
  { currentLevel: 40, currentXP: 0, targetLevel: 50, expectedXP: 995_250 },
  { currentLevel: 50, currentXP: 0, targetLevel: 60, expectedXP: 1_490_250 },
  { currentLevel: 60, currentXP: 0, targetLevel: 70, expectedXP: 2_085_250 },
  { currentLevel: 70, currentXP: 0, targetLevel: 80, expectedXP: 2_780_250 },
  { currentLevel: 80, currentXP: 0, targetLevel: 90, expectedXP: 3_575_250 },
  { currentLevel: 90, currentXP: 0, targetLevel: 100, expectedXP: 4_470_250 },
  { currentLevel: 100, currentXP: 0, targetLevel: 110, expectedXP: 5_465_250 },
  { currentLevel: 110, currentXP: 0, targetLevel: 120, expectedXP: 6_560_250 },
  { currentLevel: 120, currentXP: 0, targetLevel: 125, expectedXP: 3_722_000 },
  { currentLevel: 10, currentXP: 0, targetLevel: 100, expectedXP: 16_412_250 },
  { currentLevel: 25, currentXP: 0, targetLevel: 75, expectedXP: 6_651_250 },
  { currentLevel: 35, currentXP: 0, targetLevel: 100, expectedXP: 15_739_750 },
  { currentLevel: 50, currentXP: 0, targetLevel: 125, expectedXP: 30_148_750 },
  { currentLevel: 75, currentXP: 0, targetLevel: 125, expectedXP: 25_276_250 },
  { currentLevel: 100, currentXP: 0, targetLevel: 125, expectedXP: 15_747_500 },
  { currentLevel: 20, currentXP: 10_000, targetLevel: 40, expectedXP: 895_500 },
  { currentLevel: 50, currentXP: 50_000, targetLevel: 75, expectedXP: 4_822_500 },
  { currentLevel: 100, currentXP: 100_000, targetLevel: 125, expectedXP: 15_647_500 },
] as const;
