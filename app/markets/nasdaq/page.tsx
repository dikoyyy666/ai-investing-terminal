import MainLayout from "@/components/layout/MainLayout";
import MarketChart from "@/components/charts/MarketChart";
import NasdaqResearchPanel from "@/components/dashboard/NasdaqResearchPanel";

export default function NasdaqPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        {/* PAGE HEADER */}
        <section>
          <p className="text-sm font-medium text-blue-400">
            MARKETS / NASDAQ 100
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            NASDAQ 100 Research
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Analyze QQQ price action, forward valuation,
            historical multiples and market momentum.
          </p>
        </section>

        {/* RESEARCH SUMMARY */}
        <NasdaqResearchPanel />

        {/* MARKET TREND */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                Market Trend
              </p>

              <h2 className="mt-1 text-xl font-semibold text-white">
                QQQ
              </h2>
            </div>

            <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs text-slate-400">
              30D
            </span>

          </div>

          <div className="mt-6">
          <MarketChart symbol="QQQ" />
          </div>

        </section>

        {/* DISCLOSURE */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-sm font-medium text-white">
            Valuation Disclosure
          </p>

          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-400">
            Forward P/E estimates can differ across providers
            because of differences in analyst earnings estimates,
            constituent treatment and index methodology. Historical
            comparisons should be interpreted using the same source
            whenever possible.
          </p>

        </section>

      </div>
    </MainLayout>
  );
}