"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function WorldBar() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  async function copyWorld() {
    try {
      await navigator.clipboard.writeText(siteConfig.world);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopyStatus("idle"), 1800);
  }

  return (
    <section
      aria-labelledby="service-world-title"
      className="relative mb-5 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0d1625]/95 px-4 py-4 shadow-lg shadow-black/20 sm:flex sm:items-center sm:gap-5 sm:px-5"
    >
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/80 to-transparent" />
      <div aria-hidden="true" className="mb-3 grid size-10 shrink-0 place-items-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] sm:mb-0">
        <span className="relative block h-5 w-4 border-2 border-cyan-200/70">
          <span className="absolute bottom-1 right-0.5 size-1 bg-cyan-200" />
        </span>
      </div>
      <div className="min-w-0 sm:flex-1">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          Growtopia service world
        </p>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-mono text-2xl font-black tracking-[0.12em] text-white" id="service-world-title">
            {siteConfig.world}
          </h2>
          <p className="text-xs text-slate-500">XP packs are available here</p>
        </div>
      </div>
      <button
        className="mt-4 w-full rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-cyan-200 transition hover:border-cyan-300/35 hover:bg-cyan-300/[0.11] focus:outline-none focus:ring-2 focus:ring-cyan-300/50 sm:mt-0 sm:w-auto"
        onClick={copyWorld}
        type="button"
      >
        {copyStatus === "copied"
          ? "Copied"
          : copyStatus === "failed"
            ? "Copy failed"
            : "Copy World"}
      </button>
    </section>
  );
}
