"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export function WorldBar() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-labelledby="service-world-title"
      className="relative mb-5 grid overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0d1625]/95 p-4 shadow-lg shadow-black/20 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-center sm:gap-5 sm:p-5"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/80 to-transparent"
      />

      <div className="min-w-0">
        <div
          aria-hidden="true"
          className="mb-4 grid size-10 place-items-center rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07]"
        >
          <span className="relative block h-5 w-4 border-2 border-cyan-200/70">
            <span className="absolute bottom-1 right-0.5 size-1 bg-cyan-200" />
          </span>
        </div>
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          Growtopia service world
        </p>
        <h2
          className="mt-1 font-mono text-3xl font-black tracking-[0.12em] text-white"
          id="service-world-title"
        >
          {siteConfig.world}
        </h2>
        <p className="mt-2 text-sm font-medium text-slate-400">
          XP services available in this Growtopia world
        </p>
      </div>

      <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080d18] sm:mt-0">
        {imageFailed ? (
          <div className="pixel-placeholder grid size-full place-items-center" role="img" aria-label="Custom service image placeholder">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Custom image
            </span>
          </div>
        ) : (
          <Image
            alt="Custom XP service artwork"
            className="object-contain [image-rendering:pixelated]"
            fill
            onError={() => setImageFailed(true)}
            sizes="(max-width: 639px) calc(100vw - 72px), 192px"
            src={siteConfig.serviceImage}
            style={{ objectFit: "contain" }}
            unoptimized
          />
        )}
      </div>
    </section>
  );
}
