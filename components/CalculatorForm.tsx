"use client";

import { useEffect, useRef, useState } from "react";
import { RecommendationCard } from "@/components/RecommendationCard";
import { RequiredXpSummary } from "@/components/RequiredXpSummary";
import {
  combinationsMatch,
  optimizePacks,
  type OptimizationResult,
} from "@/lib/optimizer";
import {
  calculateRequiredXP,
  getXPForNextLevel,
  validateCalculatorInput,
  type CalculatorFieldErrors,
  type CalculatorInput,
} from "@/lib/xp";

type Calculation = OptimizationResult & {
  currentLevel: number;
  requiredXP: number;
  targetLevel: number;
  revision: number;
};

type FieldName = "currentLevel" | "currentXP" | "targetLevel";

const QUICK_TARGETS = [50, 75, 100, 125] as const;
const AUTO_CALCULATE_DELAY_MS = 150;
const inputClassName =
  "h-13 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 text-base font-semibold text-white outline-none transition placeholder:text-slate-700 hover:border-white/15 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/15 aria-[invalid=true]:border-rose-400/50 aria-[invalid=true]:focus:ring-rose-400/10";

function parseInput(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

function getInput(
  currentLevel: string,
  currentXP: string,
  targetLevel: string,
): CalculatorInput {
  return {
    currentLevel: parseInput(currentLevel),
    currentXP: parseInput(currentXP),
    targetLevel: parseInput(targetLevel),
  };
}

function createCalculation(
  input: CalculatorInput,
  previous: Calculation | null,
): Calculation {
  const requiredXP = calculateRequiredXP(
    input.currentLevel,
    input.currentXP,
    input.targetLevel,
  );

  if (
    previous?.currentLevel === input.currentLevel &&
    previous.targetLevel === input.targetLevel &&
    previous.requiredXP === requiredXP
  ) {
    return previous;
  }

  return {
    ...optimizePacks(requiredXP),
    currentLevel: input.currentLevel,
    requiredXP,
    revision: (previous?.revision ?? 0) + 1,
    targetLevel: input.targetLevel,
  };
}

export function CalculatorForm() {
  const [currentLevel, setCurrentLevel] = useState("1");
  const [currentXP, setCurrentXP] = useState("0");
  const [targetLevel, setTargetLevel] = useState("125");
  const [errors, setErrors] = useState<CalculatorFieldErrors>({});
  const [calculation, setCalculation] = useState<Calculation | null>(null);
  const currentLevelRef = useRef<HTMLInputElement>(null);
  const parsedCurrentLevel = parseInput(currentLevel);

  const currentLevelXP = (() => {
    if (
      !Number.isInteger(parsedCurrentLevel) ||
      parsedCurrentLevel < 1 ||
      parsedCurrentLevel > 124
    ) {
      return null;
    }
    return getXPForNextLevel(parsedCurrentLevel);
  })();

  useEffect(() => {
    const desktopPointer = window.matchMedia(
      "(min-width: 768px) and (pointer: fine)",
    );
    if (desktopPointer.matches) {
      currentLevelRef.current?.focus({ preventScroll: true });
      currentLevelRef.current?.select();
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const input = getInput(currentLevel, currentXP, targetLevel);
      const nextErrors = validateCalculatorInput(input);
      if (Object.keys(nextErrors).length > 0) return;

      setErrors({});
      setCalculation((previous) => createCalculation(input, previous));
    }, AUTO_CALCULATE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [currentLevel, currentXP, targetLevel]);

  function updateField(field: FieldName, value: string) {
    if (field === "currentLevel") setCurrentLevel(value);
    if (field === "currentXP") setCurrentXP(value);
    if (field === "targetLevel") setTargetLevel(value);

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = getInput(currentLevel, currentXP, targetLevel);
    const nextErrors = validateCalculatorInput(input);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCalculation((previous) => createCalculation(input, previous));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  }

  function resetCalculator() {
    setCurrentLevel("1");
    setCurrentXP("0");
    setTargetLevel("125");
    setErrors({});
    setCalculation(null);
  }

  return (
    <div>
      <form
        className="rounded-3xl border border-white/10 bg-[#0e1524]/95 p-5 shadow-2xl shadow-black/30 sm:p-6"
        noValidate
        onKeyDown={handleKeyDown}
        onSubmit={handleSubmit}
      >
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Progress input
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
              Calculate your service
            </h2>
          </div>
          <button
            className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
            onClick={resetCalculator}
            type="button"
          >
            Reset
          </button>
        </div>

        <div className="grid gap-x-4 gap-y-5 md:grid-cols-3">
          <Field
            error={errors.currentLevel}
            helper="Levels 1–124"
            id="current-level"
            label="Current Level"
          >
            <input
              aria-describedby="current-level-help current-level-error"
              aria-invalid={Boolean(errors.currentLevel)}
              className={inputClassName}
              id="current-level"
              inputMode="numeric"
              max={124}
              min={1}
              onChange={(event) => updateField("currentLevel", event.target.value)}
              ref={currentLevelRef}
              step={1}
              type="number"
              value={currentLevel}
            />
          </Field>

          <Field
            error={errors.currentXP}
            helper={
              currentLevelXP
                ? `XP inside this level · max ${(currentLevelXP - 1).toLocaleString("en-US")}`
                : "XP already earned inside this level"
            }
            id="current-xp"
            label="Current XP"
          >
            <input
              aria-describedby="current-xp-help current-xp-error"
              aria-invalid={Boolean(errors.currentXP)}
              className={inputClassName}
              id="current-xp"
              inputMode="numeric"
              max={currentLevelXP ? currentLevelXP - 1 : undefined}
              min={0}
              onChange={(event) => updateField("currentXP", event.target.value)}
              step={1}
              type="number"
              value={currentXP}
            />
          </Field>

          <Field
            error={errors.targetLevel}
            helper={
              Number.isInteger(parsedCurrentLevel) &&
              parsedCurrentLevel >= 1 &&
              parsedCurrentLevel < 125
                ? `Levels ${parsedCurrentLevel + 1}–125`
                : "Up to Level 125"
            }
            id="target-level"
            label="Target Level"
          >
            <input
              aria-describedby="target-level-help target-level-error"
              aria-invalid={Boolean(errors.targetLevel)}
              className={inputClassName}
              id="target-level"
              inputMode="numeric"
              max={125}
              min={
                Number.isInteger(parsedCurrentLevel) && parsedCurrentLevel >= 1
                  ? parsedCurrentLevel + 1
                  : 2
              }
              onChange={(event) => updateField("targetLevel", event.target.value)}
              step={1}
              type="number"
              value={targetLevel}
            />
            <div aria-label="Quick target levels" className="mt-2 grid grid-cols-4 gap-1.5">
              {QUICK_TARGETS.map((quickTarget) => {
                const disabled =
                  Number.isInteger(parsedCurrentLevel) &&
                  parsedCurrentLevel >= quickTarget;
                const selected = targetLevel === String(quickTarget);

                return (
                  <button
                    aria-pressed={selected}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2 py-1.5 font-mono text-[10px] font-semibold text-slate-500 transition hover:border-white/15 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/40 disabled:cursor-not-allowed disabled:opacity-25 aria-pressed:border-cyan-300/30 aria-pressed:bg-cyan-300/[0.08] aria-pressed:text-cyan-200"
                    disabled={disabled}
                    key={quickTarget}
                    onClick={() => updateField("targetLevel", String(quickTarget))}
                    type="button"
                  >
                    {quickTarget}
                  </button>
                );
              })}
            </div>
          </Field>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-600">
            Results update automatically when all fields are valid.
          </p>
          <button
            className="h-12 w-full rounded-xl bg-cyan-300 px-7 text-sm font-black tracking-[0.1em] text-slate-950 shadow-lg shadow-cyan-950/20 transition hover:bg-cyan-200 active:translate-y-px focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#0e1524] sm:w-auto"
            type="submit"
          >
            CALCULATE
          </button>
        </div>
      </form>

      {calculation ? (
        <div aria-live="polite" className="results-reveal mt-5" key={calculation.revision}>
          <RequiredXpSummary
            currentLevel={calculation.currentLevel}
            requiredXP={calculation.requiredXP}
            targetLevel={calculation.targetLevel}
          />

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <RecommendationCard
              combination={calculation.fastest}
              currentLevel={calculation.currentLevel}
              requiredXP={calculation.requiredXP}
              sharedWinner={combinationsMatch(
                calculation.fastest,
                calculation.cheapest,
              )}
              targetLevel={calculation.targetLevel}
              type="fastest"
            />
            <RecommendationCard
              combination={calculation.cheapest}
              currentLevel={calculation.currentLevel}
              requiredXP={calculation.requiredXP}
              sharedWinner={combinationsMatch(
                calculation.fastest,
                calculation.cheapest,
              )}
              targetLevel={calculation.targetLevel}
              type="cheapest"
            />
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-white/10 bg-black/10 px-6 py-8 text-center">
          <p className="text-sm leading-6 text-slate-500">
            Enter your progress to compare the fastest and cheapest options.
          </p>
        </div>
      )}
    </div>
  );
}

type FieldProps = {
  children: React.ReactNode;
  error?: string;
  helper: string;
  id: string;
  label: string;
};

function Field({ children, error, helper, id, label }: FieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-300" htmlFor={id}>
        {label}
      </label>
      {children}
      <p className="mt-2 min-h-4 text-[11px] leading-4 text-slate-600" id={`${id}-help`}>
        {helper}
      </p>
      {error ? (
        <p className="mt-1 text-[11px] leading-4 text-rose-300" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
