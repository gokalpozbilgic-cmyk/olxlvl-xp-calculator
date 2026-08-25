import {
  cumulativeXP,
  MAX_LEVEL,
  MIN_LEVEL,
  XP_TO_NEXT_LEVEL,
} from "@/data/xpTable";

export type CalculatorInput = {
  currentLevel: number;
  currentXP: number;
  targetLevel: number;
};

export type CalculatorFieldErrors = Partial<
  Record<keyof CalculatorInput, string>
>;

export function getXPForNextLevel(currentLevel: number): number {
  if (
    !Number.isInteger(currentLevel) ||
    currentLevel < MIN_LEVEL ||
    currentLevel >= MAX_LEVEL
  ) {
    throw new RangeError(`Current level must be ${MIN_LEVEL}–${MAX_LEVEL - 1}.`);
  }

  return XP_TO_NEXT_LEVEL[currentLevel];
}

export function validateCalculatorInput(
  input: CalculatorInput,
): CalculatorFieldErrors {
  const errors: CalculatorFieldErrors = {};
  const currentLevelValid =
    Number.isInteger(input.currentLevel) &&
    input.currentLevel >= MIN_LEVEL &&
    input.currentLevel < MAX_LEVEL;
  const targetLevelValid =
    Number.isInteger(input.targetLevel) &&
    input.targetLevel > MIN_LEVEL &&
    input.targetLevel <= MAX_LEVEL;

  if (!Number.isFinite(input.currentLevel)) {
    errors.currentLevel = "Enter your current level.";
  } else if (!Number.isInteger(input.currentLevel)) {
    errors.currentLevel = "Use a whole level number.";
  } else if (!currentLevelValid) {
    errors.currentLevel = `Current level must be ${MIN_LEVEL}–${MAX_LEVEL - 1}.`;
  }

  if (!Number.isFinite(input.currentXP)) {
    errors.currentXP = "Enter your current XP.";
  } else if (!Number.isInteger(input.currentXP)) {
    errors.currentXP = "Use a whole XP number.";
  } else if (input.currentXP < 0) {
    errors.currentXP = "Current XP cannot be negative.";
  } else if (
    currentLevelValid &&
    input.currentXP >= getXPForNextLevel(input.currentLevel)
  ) {
    errors.currentXP = `Level ${input.currentLevel} ends at ${getXPForNextLevel(input.currentLevel).toLocaleString("en-US")} XP.`;
  }

  if (!Number.isFinite(input.targetLevel)) {
    errors.targetLevel = "Enter a target level.";
  } else if (!Number.isInteger(input.targetLevel)) {
    errors.targetLevel = "Use a whole level number.";
  } else if (!targetLevelValid) {
    errors.targetLevel = `Target level must be ${MIN_LEVEL + 1}–${MAX_LEVEL}.`;
  } else if (
    Number.isInteger(input.currentLevel) &&
    input.targetLevel <= input.currentLevel
  ) {
    errors.targetLevel = "Target level must be higher than your current level.";
  }

  return errors;
}

export function calculateRequiredXP(
  currentLevel: number,
  currentXP: number,
  targetLevel: number,
): number {
  const input = { currentLevel, currentXP, targetLevel };
  const errors = validateCalculatorInput(input);

  if (Object.keys(errors).length > 0) {
    throw new RangeError("Cannot calculate XP from invalid level progress.");
  }

  return cumulativeXP[targetLevel] - cumulativeXP[currentLevel] - currentXP;
}
