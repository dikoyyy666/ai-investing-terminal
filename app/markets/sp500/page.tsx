import MainLayout from "@/components/layout/MainLayout";
import MarketChart from "@/components/charts/MarketChart";
import Sp500ResearchPanel from "@/components/dashboard/Sp500ResearchPanel";

export default function Sp500Page() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        <section>
          <p className="text-sm font-medium text-blue-400">
            MARKETS / S&P 500
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            S&P 500 Research
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Analyze SPY price action, forward valuation,
            historical multiples and broad-market momentum.
          </p>
        </section>

        <Sp500ResearchPanel />

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                Market Trend
              </p>

              <h2 className="mt-1 text-xl font-semibold text-white">
                S&P 500
              </h2>
            </div>

            <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs text-slate-400">
              30D
            </span>

          </div>

          <div className="mt-6">
           <MarketChart symbol="SPY" />
          </div>

        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-sm font-medium text-white">
            Valuation Disclosure
          </p>

          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-400">
            Forward P/E is based on expected earnings rather than
            trailing earnings. Historical comparisons should use the
            same methodology and data provider where possible.
          </p>

        </section>

      </div>
    </MainLayout>
  );
}