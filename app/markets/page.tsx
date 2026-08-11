import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";

const marketSections = [
  {
    title: "Semiconductors",
    symbol: "SOXX",
    description:
      "Forward valuation proxy, holdings coverage, earnings yield and data quality.",
    href: "/markets/semiconductors",
    status: "Available",
  },

{
  title: "NASDAQ 100",
  symbol: "QQQ",
  description:
    "Price trend, Forward P/E, historical valuation and market momentum.",
  href: "/markets/nasdaq",
  status: "Available",
},

{
  title: "S&P 500",
  symbol: "SPX",
  description:
    "Forward P/E, historical averages and broad-market valuation.",
  href: "/markets/sp500",
  status: "Available",
},

  {
    title: "Macro Market",
    symbol: "MACRO",
    description:
      "VIX, Treasury yields, market risk and macro environment.",
    href: "/macro",
    status: "Coming Soon",
  },
];

export default function MarketsPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-[1600px] space-y-8">

        {/* PAGE HEADER */}
        <section>
          <p className="text-sm font-medium text-blue-400">
            MARKETS
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Market Research
          </h1>

          <p className="mt-2 max-w-3xl text-slate-400">
            Explore market valuation, trend,
            macro conditions and sector-level
            research.
          </p>
        </section>

        {/* MARKET MODULES */}
        <section>
          <div className="mb-4">

            <h2 className="text-xl font-semibold text-white">
              Research Modules
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a market or sector for detailed analysis.
            </p>

          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

            {marketSections.map(
              (market) => (
                <MarketResearchCard
                  key={market.title}
                  title={market.title}
                  symbol={market.symbol}
                  description={
                    market.description
                  }
                  href={market.href}
                  status={market.status}
                />
              )
            )}

          </div>
        </section>

        {/* SYSTEM STATUS */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

          <p className="text-sm font-medium text-white">
            Research System
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatusCard
              label="Market Prices"
              value="Live"
            />

            <StatusCard
              label="Macro Data"
              value="Connected"
            />

            <StatusCard
              label="Forward Valuation"
              value="Partial"
            />

            <StatusCard
              label="Semiconductor Model"
              value="Active"
            />

          </div>

        </section>

      </div>
    </MainLayout>
  );
}

function MarketResearchCard({
  title,
  symbol,
  description,
  href,
  status,
}: {
  title: string;
  symbol: string;
  description: string;
  href: string;
  status: string;
}) {
  const available =
    status === "Available";

  return (
    <div className="flex min-h-[220px] flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-xs font-medium text-blue-400">
            {symbol}
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {title}
          </h3>
        </div>

        <span
          className={
            available
              ? "rounded-full border border-emerald-900 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-400"
              : "rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-500"
          }
        >
          {status}
        </span>

      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        {description}
      </p>

      <div className="mt-auto pt-6">

        {available ? (
          <Link
            href={href}
            className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
          >
            Open research →
          </Link>
        ) : (
          <span className="text-sm text-slate-600">
            Module under development
          </span>
        )}

      </div>

    </div>
  );
}

function StatusCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-950/60 p-4">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="mt-2 font-semibold text-white">
        {value}
      </p>

    </div>
  );
}