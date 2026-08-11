import MainLayout from "@/components/layout/MainLayout";
import MarketChart from "@/components/charts/MarketChart";
import StockResearchPanel from "@/components/dashboard/StockResearchPanel";

type StockPageProps = {
  params: Promise<{
    symbol: string;
  }>;
};

export default async function StockPage({
  params,
}: StockPageProps) {
  const { symbol } = await params;

  const ticker =
    symbol.toUpperCase();

  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        <section>
          <p className="text-sm font-medium text-blue-400">
            AI STOCKS / {ticker}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            {ticker} Research
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Price, momentum, valuation and historical market trend.
          </p>
        </section>

        <StockResearchPanel
          symbol={ticker}
        />

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                Market Trend
              </p>

              <h2 className="mt-1 text-xl font-semibold text-white">
                {ticker}
              </h2>
            </div>

            <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs text-slate-400">
              30D
            </span>

          </div>

          <div className="mt-6">
            <MarketChart
              symbol={ticker}
              height={320}
            />
          </div>

        </section>

      </div>
    </MainLayout>
  );
}