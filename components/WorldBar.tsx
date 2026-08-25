"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export function WorldBar() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-labelledby="service-world-title"
      className="relative mb-5 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0d1625]/95 p-4 shadow-lg shadow-black/20 sm:p-5"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/80 to-transparent"
      />

      <div className="min-w-0">
        <div className="relative mb-4 size-12 overflow-hidden rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07]">
          {imageFailed ? (
            <div
              aria-label="Custom world icon placeholder"
              className="pixel-placeholder grid size-full place-items-center"
              role="img"
            >
              <span
                aria-hidden="true"
                className="relative block size-4 rounded border border-cyan-200/45"
              >
                <span className="absolute bottom-1 right-1 size-1 rounded-full bg-cyan-200/55" />
              </span>
            </div>
          ) : (
            <Image
              alt="Custom Growtopia service icon"
              className="object-contain [image-rendering:pixelated]"
              fill
              onError={() => setImageFailed(true)}
              sizes="48px"
              src={siteConfig.worldIcon}
              style={{ objectFit: "contain" }}
              unoptimized
            />
          )}
        </div>
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Growtopia service world
        </p>
        <h2
          className="mt-1 font-mono text-3xl font-black tracking-[0.12em] text-white"
          id="service-world-title"
        >
          {siteConfig.world}
        </h2>
        <p className="mt-2 text-sm font-medium text-slate-300">
          XP services available in this Growtopia world
        </p>
      </div>
    </section>
  );
}
