"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export function AccessGate() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/access", {
        body: JSON.stringify({ code }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as { error?: string; ok?: boolean };

      if (!response.ok || !result.ok) {
        setError(result.error ?? "Unable to check that code. Please try again.");
        return;
      }

      router.refresh();
    } catch {
      setError("Unable to check that code. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#070b14] px-5 py-10 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(34,211,238,.13),transparent_35%),radial-gradient(circle_at_88%_86%,rgba(139,92,246,.09),transparent_30%)]"
      />
      <div aria-hidden="true" className="pixel-grid fixed inset-0 opacity-25" />

      <section className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#0e1524]/95 p-6 shadow-2xl shadow-black/40 sm:p-8">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
        <div className="grid size-11 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-mono text-sm font-black text-cyan-200">
          XP
        </div>
        <p className="mt-7 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Private service tool
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
          {siteConfig.name}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Enter the shared code to open the private calculator.
        </p>

        <form className="mt-7" onSubmit={handleSubmit}>
          <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="access-code">
            Access Code
          </label>
          <input
            aria-describedby={error ? "access-error" : undefined}
            aria-invalid={Boolean(error)}
            autoComplete="current-password"
            autoFocus
            className="h-13 w-full rounded-xl border border-white/10 bg-[#080d18] px-4 text-base font-medium text-white outline-none transition focus:border-cyan-300/40 focus:ring-2 focus:ring-cyan-300/15 aria-[invalid=true]:border-rose-400/50"
            id="access-code"
            maxLength={256}
            onChange={(event) => {
              setCode(event.target.value);
              if (error) setError("");
            }}
            required
            type="password"
            value={code}
          />
          <p aria-live="polite" className="mt-2 min-h-5 text-xs text-rose-300" id="access-error">
            {error}
          </p>
          <button
            className="mt-3 h-13 w-full rounded-xl bg-cyan-300 px-6 text-sm font-black tracking-[0.1em] text-slate-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#0e1524] disabled:cursor-wait disabled:opacity-70"
            disabled={isSubmitting || code.length === 0}
            type="submit"
          >
            {isSubmitting ? "CHECKING…" : "ENTER"}
          </button>
        </form>

        <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5 text-xs">
          <span className="text-slate-600">Growtopia service world</span>
          <span className="font-mono font-bold tracking-[0.16em] text-cyan-200">
            {siteConfig.world}
          </span>
        </div>
      </section>
    </main>
  );
}
