type MarketCardProps = {
  title: string;
  ticker?: string;
  value?: string;
  status?: string;
  change?: number;
  loading?: boolean;
};

export default function MarketCard({
  title,
  ticker,
  value = "—",
  status,
  change,
  loading = false,
}: MarketCardProps) {
  const changePositive =
    typeof change === "number" && change > 0;

  const changeNegative =
    typeof change === "number" && change < 0;

  const changeColor = changePositive
    ? "text-emerald-400"
    : changeNegative
      ? "text-red-400"
      : "text-slate-400";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-sm font-medium text-slate-400">
            {title}
          </p>

          {ticker && (
            <p className="mt-1 text-xs text-slate-600">
              {ticker}
            </p>
          )}
        </div>

        {typeof change === "number" && (
          <span
            className={`text-sm font-medium ${changeColor}`}
          >
            {change > 0 ? "+" : ""}
            {change.toFixed(2)}%
          </span>
        )}

      </div>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
        {loading ? "Loading..." : value}
      </h2>

      {status && (
        <p className="mt-2 text-sm text-slate-400">
          {status}
        </p>
      )}

    </div>
  );
}