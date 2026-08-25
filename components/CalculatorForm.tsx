"use client";

import { useState } from "react";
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
} from "@/lib/xp";

type Calculation = OptimizationResult & {
  currentLevel: number;
  requiredXP: number;
  targetLevel: number;
  revision: number;
};

type FieldName = "currentLevel" | "currentXP" | "targetLevel";

const inputClassName =
  "h-13 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 text-base font-medium text-white outline-none transition placeholder:text-slate-700 hover:border-white/15 focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/15 aria-[invalid=true]:border-rose-400/50 aria-[invalid=true]:focus:ring-rose-400/10";

function parseInput(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export function CalculatorForm() {
  const [currentLevel, setCurrentLevel] = useState("1");
  const [currentXP, setCurrentXP] = useState("0");
  const [targetLevel, setTargetLevel] = useState("125");
  const [errors, setErrors] = useState<CalculatorFieldErrors>({});
  const [calculation, setCalculation] = useState<Calculation | null>(null);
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
    const input = {
      currentLevel: parseInput(currentLevel),
      currentXP: parseInput(currentXP),
      targetLevel: parseInput(targetLevel),
    };
    const nextErrors = validateCalculatorInput(input);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const requiredXP = calculateRequiredXP(
      input.currentLevel,
      input.currentXP,
      input.targetLevel,
    );
    const optimized = optimizePacks(requiredXP);
    setErrors({});
    setCalculation((previous) => ({
      ...optimized,
      currentLevel: input.currentLevel,
      targetLevel: input.targetLevel,
      requiredXP,
      revision: (previous?.revision ?? 0) + 1,
    }));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.currentTarget.requestSubmit();
    }
  }

  return (
    <div>
      <form
        className="rounded-3xl border border-white/10 bg-[#0e1524]/95 p-5 shadow-2xl shadow-black/30 sm:p-7"
        noValidate
        onKeyDown={handleKeyDown}
        onSubmit={handleSubmit}
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Progress input
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
              Calculate your service
            </h2>
          </div>
          <p className="text-xs text-slate-600">Levels 1–125 · exact progression</p>
        </div>

        <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1fr_auto] lg:items-start">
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
              step={1}
              type="number"
              value={currentLevel}
            />
          </Field>

          <Field
            error={errors.currentXP}
            helper={
              currentLevelXP
                ? `XP already earned at your current level · max ${(currentLevelXP - 1).toLocaleString("en-US")}`
                : "XP already earned at your current level"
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
          </Field>

          <div className="sm:col-span-2 lg:col-span-1 lg:pt-6">
            <button
              className="h-13 w-full rounded-xl bg-cyan-300 px-7 text-sm font-black tracking-[0.1em] text-slate-950 shadow-lg shadow-cyan-950/20 transition hover:bg-cyan-200 active:translate-y-px focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#0e1524] lg:w-auto"
              type="submit"
            >
              CALCULATE
            </button>
          </div>
        </div>
      </form>

      {calculation ? (
        <div
          aria-live="polite"
          className="results-reveal mt-6"
          key={calculation.revision}
        >
          <RequiredXpSummary
            currentLevel={calculation.currentLevel}
            requiredXP={calculation.requiredXP}
            targetLevel={calculation.targetLevel}
          />

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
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
        <div className="mt-6 rounded-2xl border border-dashed border-white/10 bg-black/10 px-6 py-10 text-center sm:py-12">
          <span
            aria-hidden="true"
            className="mx-auto grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs text-slate-600"
          >
            XP
          </span>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
            Enter your current progress to compare the fastest and cheapest
            leveling options.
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
      <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor={id}>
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
