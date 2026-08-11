import MainLayout from "@/components/layout/MainLayout";
import MarketGrid from "@/components/dashboard/MarketGrid";
import ValuationGrid from "@/components/dashboard/ValuationGrid";
import ScoreCard from "@/components/dashboard/ScoreCard";
import MarketChart from "@/components/charts/MarketChart";
import MacroGrid from "@/components/dashboard/MacroGrid";
import SemiconductorProxyCard from "@/components/dashboard/SemiconductorProxyCard";


export default function Home() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        {/* 1. PAGE TITLE */}
        <section>
          <p className="text-sm font-medium text-blue-400">
            MARKET OVERVIEW
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Dashboard
          </h1>

          <p className="mt-2 text-slate-400">
            Monitor markets, valuations and investment opportunities.
          </p>
        </section>

        {/* 2. MARKET PRICE */}
        <MarketGrid />

        {/* 3. VALUATION */}
<section>
  <div className="mb-4">
    <p className="text-sm font-medium text-blue-400">
      VALUATION
    </p>

    <h2 className="mt-1 text-xl font-semibold">
      Forward Earnings Multiples
    </h2>

    <p className="mt-1 text-sm text-slate-500">
      Compare current forward P/E with valuation ranges.
    </p>
  </div>

<div className="space-y-4">
  <ValuationGrid />

  <SemiconductorProxyCard />

  <div className="flex justify-end">
    <a
      href="/markets/semiconductors"
      className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
    >
      View semiconductor details →
    </a>
  </div>
</div>
</section>

        {/* 4. MACRO */}
        <section>
          <div className="mb-4">
            <p className="text-sm font-medium text-blue-400">
              MACRO & RISK
            </p>

            <h2 className="mt-1 text-xl font-semibold">
              Market Environment
            </h2>
          </div>

          <MacroGrid />
        </section>

        {/* 5. MARKET SCORE + CHART */}
        <section className="grid gap-6 xl:grid-cols-3">

          <ScoreCard />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 xl:col-span-2">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-400">
                  Market Trend
                </p>

                <h2 className="mt-1 text-xl font-semibold">
                  NASDAQ 100
                </h2>
              </div>

              <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs text-slate-400">
                1D
              </span>

            </div>

            <div className="mt-6">
           <MarketChart symbol="QQQ" />
            </div>
          </div>

        </section>

      </div>
    </MainLayout>
  );
}