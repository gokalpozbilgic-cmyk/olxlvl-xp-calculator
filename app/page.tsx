import { cookies } from "next/headers";
import { AccessGate } from "@/components/AccessGate";
import { CalculatorForm } from "@/components/CalculatorForm";
import { PackInfo } from "@/components/PackInfo";
import { WorldBar } from "@/components/WorldBar";
import { siteConfig } from "@/config/site";
import {
  ACCESS_COOKIE_NAME,
  getConfiguredAccessCode,
  isValidAccessSession,
} from "@/lib/access";

export const dynamic = "force-dynamic";

export default async function Home() {
  const accessCode = getConfiguredAccessCode();

  if (accessCode) {
    const cookieStore = await cookies();
    const hasAccess = await isValidAccessSession(
      cookieStore.get(ACCESS_COOKIE_NAME)?.value,
      accessCode,
    );
    if (!hasAccess) return <AccessGate />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b14] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(34,211,238,.11),transparent_30%),radial-gradient(circle_at_92%_24%,rgba(139,92,246,.08),transparent_28%),radial-gradient(circle_at_55%_100%,rgba(16,185,129,.04),transparent_28%)]"
      />
      <div aria-hidden="true" className="pixel-grid fixed inset-0 opacity-25" />

      <div className="relative mx-auto w-full max-w-[1180px] px-5 py-6 sm:px-8 sm:py-8 lg:py-9">
        <header className="mb-8 flex items-center gap-4 sm:mb-10">
          <div className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-cyan-300/20 bg-cyan-300/10 font-mono text-sm font-black text-cyan-200 shadow-lg shadow-cyan-950/20">
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-cyan-300/60" />
            XP
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
              {siteConfig.name}
            </p>
            <p className="text-xs text-slate-500 sm:text-sm">{siteConfig.subtitle}</p>
          </div>
          <div className="ml-auto hidden items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-700 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.65)]" />
            Local calculation
          </div>
        </header>

        <section className="mx-auto max-w-[1060px]">
          <div className="mb-6 max-w-3xl">
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-300 sm:text-xs">
              Level planning, solved
            </p>
            <h1 className="max-w-2xl text-[clamp(2.35rem,6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-white">
              Your target level. Two clear paths.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Enter your exact progress. We calculate the XP gap, then find the
              fastest and cheapest pack combinations automatically.
            </p>
          </div>

          <WorldBar />
          <CalculatorForm />
          <PackInfo />
        </section>

        <footer className="mx-auto mt-12 flex max-w-[1060px] flex-col gap-2 border-t border-white/[0.06] pt-6 text-[11px] leading-5 text-slate-700 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.name} · private service utility</p>
          <p>Progression verified through Level 125 · prices include food</p>
        </footer>
      </div>
    </main>
  );
}
